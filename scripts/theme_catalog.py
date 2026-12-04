"""Validate the site's intentionally narrow Keystone v1 publication profile."""
import argparse
import hashlib
import io
import json
from pathlib import Path
import re
import stat
import struct
import zipfile
import zlib

ROOT = Path(__file__).resolve().parents[1]
SLUG = r'[a-z0-9]+(?:-[a-z0-9]+)*'
VERSION = r'(?:0|[1-9][0-9]{0,8})(?:\.(?:0|[1-9][0-9]{0,8})){2}'
COLORS = {'lightBackground', 'darkBackground'} | {
    mode + key + 'Color' for mode in ('light', 'dark') for key in (
        'AppBar', 'SideBar', 'Primary', 'Info', 'Error', 'Warning', 'Success', 'Accent', 'Card')
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read_file(path, limit=None):
    require(path.is_file() and not path.is_symlink(), f'expected regular file: {path}')
    with path.open('rb') as file:
        data = file.read() if limit is None else file.read(limit + 1)
    require(limit is None or len(data) <= limit, f'file too large: {path}')
    return data


def decode(data):
    def unique(pairs):
        result = dict(pairs)
        require(len(result) == len(pairs), 'duplicate JSON key')
        return result
    result = json.loads(data.decode('utf-8'), object_pairs_hook=unique)
    require(isinstance(result, dict), 'expected JSON object')
    return result


LFS_POINTER_PREFIX = b'version https://git-lfs.github.com/spec/v1'


def validate_package(data):
    require(not data.startswith(LFS_POINTER_PREFIX),
            'theme.xtheme is a Git LFS pointer; fetch LFS objects before validating')
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        entries = archive.infolist()
        require(len(entries) == 1 and entries[0].orig_filename == 'theme.json',
                'colors-only package must contain exactly one root theme.json')
        entry = entries[0]
        require(stat.S_IFMT(entry.external_attr >> 16) in (0, stat.S_IFREG)
                and not (entry.external_attr & 0x10), 'theme.json must be a regular file')
        require(entry.flag_bits & 1 == 0 and entry.compress_type in (zipfile.ZIP_STORED, zipfile.ZIP_DEFLATED),
                'unsupported ZIP encoding')
        require(entry.file_size <= 16_384, 'theme.json exceeds 16 KiB')
        with archive.open(entry) as file:
            raw = file.read(16_385)
        require(len(raw) == entry.file_size, 'invalid ZIP entry size')
        theme = decode(raw)
    require({'ui', 'version', 'assets', 'colors'} <= theme.keys()
            and theme.keys() <= {'ui', 'version', 'assets', 'colors', 'settings'}, 'unexpected manifest fields')
    require(theme['ui'] == 'keystone' and type(theme['version']) is int and theme['version'] == 1,
            'expected Keystone theme format v1')
    require(theme['assets'] == {}, 'media and remote references are not accepted yet')
    colors = theme['colors']
    require(isinstance(colors, dict) and colors and colors.keys() <= COLORS and all(
        isinstance(value, str) and re.fullmatch(r'#[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?', value) for value in colors.values()),
        'expected supported Keystone color keys with #RRGGBB or #RRGGBBAA values')
    settings = theme.get('settings', {})
    require(isinstance(settings, dict) and settings.keys() <= {'dark', 'customCssEnabled'}
            and settings.get('customCssEnabled', False) is False
            and (type(settings.get('dark', False)) is bool or settings.get('dark') == 'system'),
            'only dark mode and disabled custom CSS are accepted')

    # Publish a canonical archive, not contributor-controlled ZIP metadata.
    output = io.BytesIO()
    with zipfile.ZipFile(output, 'w') as archive:
        entry = zipfile.ZipInfo('theme.json')
        archive.writestr(entry, json.dumps(theme, sort_keys=True, separators=(',', ':')).encode())
    return output.getvalue()


def validate_preview(data):
    require(data.startswith(b'\x89PNG\r\n\x1a\n') and len(data) >= 45, 'expected a PNG screenshot')
    offset = 8
    saw_image = False
    while offset + 12 <= len(data):
        size, kind = struct.unpack_from('>I4s', data, offset)
        end = offset + 12 + size
        require(end <= len(data), 'truncated PNG chunk')
        payload = data[offset + 8:end - 4]
        require(zlib.crc32(kind + payload) == struct.unpack_from('>I', data, end - 4)[0], 'bad PNG CRC')
        if offset == 8:
            require(kind == b'IHDR' and size == 13, 'invalid PNG header')
            width, height = struct.unpack_from('>II', payload)
            require(0 < width <= 2560 and 0 < height <= 1440, 'PNG exceeds 2560 × 1440')
        require(kind not in (b'acTL', b'fcTL', b'fdAT'), 'animated PNG not accepted')
        saw_image |= kind == b'IDAT' and size > 0
        if kind == b'IEND':
            require(size == 0 and saw_image and end == len(data), 'invalid PNG ending')
            return
        offset = end
    raise ValueError('missing PNG ending')


def build_catalog(entries, output=None):
    require(entries.is_dir() and not entries.is_symlink(), 'invalid entries directory')
    registry, files = [], {}
    for directory in sorted(entries.iterdir()):
        if directory.name == '.gitkeep' and not read_file(directory, 0):
            continue
        try:
            require(directory.is_dir() and not directory.is_symlink(), 'expected an entry directory')
            require({p.name for p in directory.iterdir()} == {'entry.json', 'theme.xtheme', 'preview.png'},
                    'entry must contain exactly entry.json, theme.xtheme and preview.png')
            meta = decode(read_file(directory / 'entry.json', 4096))
            require(meta.keys() == {'id', 'version', 'name', 'author', 'description', 'license', 'tags', 'withdrawn'},
                    'unexpected entry metadata fields')
            for key, limit in {'id': 64, 'version': 32, 'name': 80, 'author': 80, 'description': 500, 'license': 80}.items():
                value = meta[key]
                require(isinstance(value, str) and 0 < len(value) <= limit and value == value.strip()
                        and value.isprintable(), f'invalid {key}')
            slug, version, tags = meta['id'], meta['version'], meta['tags']
            require(re.fullmatch(SLUG, slug) and re.fullmatch(VERSION, version)
                    and directory.name == f'{slug}@{version}', 'expected directory <slug>@<major.minor.patch>')
            require(isinstance(tags, list) and 1 <= len(tags) <= 8 and all(
                isinstance(tag, str) and len(tag) <= 32 and re.fullmatch(SLUG, tag) for tag in tags
            ) and len(set(tags)) == len(tags), 'invalid tags')
            require(type(meta['withdrawn']) is bool, 'withdrawn must be a boolean')
            package = read_file(directory / 'theme.xtheme')
            preview = read_file(directory / 'preview.png', 2 * 1024 * 1024)
            package = validate_package(package)
            validate_preview(preview)
            if meta.pop('withdrawn'):
                continue
            digest = hashlib.sha256(package).hexdigest()
            preview_digest = hashlib.sha256(preview).hexdigest()
            package_path = f'theme-files/{slug}/{version}/{digest}.xtheme'
            preview_path = f'theme-files/{slug}/{version}/{preview_digest}.png'
            files.update({package_path: package, preview_path: preview})
            registry.append(dict(meta, packageUrl='/' + package_path, previewUrl='/' + preview_path,
                                 bytes=len(package), sha256=digest, ui='keystone', formatVersion=1))
        except (ValueError, OSError, RuntimeError, zipfile.BadZipFile, zlib.error, NotImplementedError) as error:
            raise ValueError(f'{directory.name}: {error}') from error
    result = {'schemaVersion': 1, 'themes': registry}
    if output is not None:
        require(output.is_dir() and not output.is_symlink()
                and not (output / 'theme-files').exists() and not (output / 'themes.json').exists(),
                'output must be a fresh site build directory without existing theme assets')
        for path, data in files.items():
            target = output / path
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
        (output / 'themes.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return result


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, help='fresh site build output directory')
    args = parser.parse_args()
    try:
        result = build_catalog(ROOT / 'theme-catalog' / 'entries', args.output)
    except (ValueError, OSError) as exc:
        parser.exit(1, f'Theme catalog validation failed: {exc}\n')
    print(f"Validated theme catalog: {len(result['themes'])} listed version(s)")
