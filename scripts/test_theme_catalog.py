import hashlib
import io
import json
from pathlib import Path
import stat
import struct
import tempfile
import unittest
import zipfile
import zlib

from theme_catalog import build_catalog, validate_package, validate_preview

THEME = {'ui': 'keystone', 'version': 1, 'assets': {}, 'colors': {'darkBackground': '#121212A5'}}


def package(theme=THEME, name='theme.json', extra=None):
    out = io.BytesIO()
    with zipfile.ZipFile(out, 'w', compression=zipfile.ZIP_DEFLATED) as archive:
        archive.writestr(name, json.dumps(theme))
        if extra:
            archive.writestr(extra, 'extra')
    return out.getvalue()


def preview(width=1):
    def chunk(kind, payload):
        return struct.pack('>I', len(payload)) + kind + payload + struct.pack('>I', zlib.crc32(kind + payload))
    return (b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', width, 1, 8, 2, 0, 0, 0))
            + chunk(b'IDAT', zlib.compress(b'\0\x12\x12\x12')) + chunk(b'IEND', b''))


class CatalogTest(unittest.TestCase):
    def test_bad_packages(self):
        symlink = zipfile.ZipInfo('theme.json')
        symlink.create_system = 3
        symlink.external_attr = (stat.S_IFLNK | 0o777) << 16
        for data in (b'not a zip', package(name='../theme.json'), package(name='THEME.JSON'),
                     package(name=symlink), package(extra='theme.css'), package(extra='assets/file'),
                     package(dict(THEME, version=True)), package(dict(THEME, version=2)),
                     package(dict(THEME, assets={'font': {'url': 'https://example.com/font'}})),
                     package(dict(THEME, colors={'darkBackground': 'url(https://example.com)'})),
                     package(dict(THEME, settings={'customCssEnabled': True})),
                     package(dict(THEME, colors={'darkBackground': 'x' * 17000}))):
            with self.subTest(data=data[:30]), self.assertRaises((ValueError, zipfile.BadZipFile)):
                validate_package(data)

    def test_lfs_pointer_rejected(self):
        pointer = (
            b'version https://git-lfs.github.com/spec/v1\n'
            b'oid sha256:4d7a214614ab2935c943f9e0ff69d22eadbb8f32b1258daaa5e2ca24d17e2393\n'
            b'size 12345\n'
        )
        with self.assertRaisesRegex(ValueError, 'Git LFS pointer'):
            validate_package(pointer)

    def test_bad_previews(self):
        for data in (b'<svg/>', preview(2561), preview()[:-4], preview() + b'trailing'):
            with self.subTest(data=data[:30]), self.assertRaises(ValueError):
                validate_preview(data)

    def test_publish_and_withdraw(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            entries = root / 'entries'
            entry = entries / 'fixture@1.2.3'
            entry.mkdir(parents=True)
            meta = dict(id='fixture', version='1.2.3', name='Fixture', author='Test', description='Palette',
                        license='Test only', tags=['dark'], withdrawn=False)
            (entry / 'entry.json').write_text(json.dumps(meta))
            (entry / 'preview.png').write_bytes(preview())
            data = io.BytesIO(package())
            with zipfile.ZipFile(data, 'a') as archive:
                archive.comment = b'x' * (40 * 1024)
            package_bytes = data.getvalue()
            (entry / 'theme.xtheme').write_bytes(package_bytes)
            dist = root / 'dist'
            dist.mkdir()
            result = build_catalog(entries, dist)
            self.assertEqual(result, json.loads((dist / 'themes.json').read_text()))
            theme, = result['themes']
            data = (dist / theme['packageUrl'].lstrip('/')).read_bytes()
            self.assertEqual(data, validate_package(package_bytes))
            self.assertEqual(validate_package(data), data)
            self.assertEqual(theme['bytes'], len(data))
            self.assertEqual(theme['sha256'], hashlib.sha256(data).hexdigest())
            self.assertEqual((dist / theme['previewUrl'].lstrip('/')).read_bytes(), preview())
            (entry / 'entry.json').write_text(json.dumps(dict(meta, withdrawn=True)))
            dist2 = root / 'dist2'
            dist2.mkdir()
            self.assertEqual(build_catalog(entries, dist2)['themes'], [])
            self.assertFalse((dist2 / 'theme-files').exists())
            with self.assertRaisesRegex(ValueError, 'fresh site build'):
                build_catalog(entries, dist)
            (entry / 'entry.json').write_text(json.dumps(dict(meta, tags=['dark', 'dark'])))
            with self.assertRaisesRegex(ValueError, 'invalid tags'):
                build_catalog(entries)
