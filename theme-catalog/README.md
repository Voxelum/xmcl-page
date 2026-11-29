# Community theme submissions

Open a pull request against `master`. Add one directory per release under `theme-catalog/entries/`, named `<id>@<major.minor.patch>`. Copy `entry.template.json` into that directory as `entry.json`, and fill in all fields. Include `theme.xtheme` and an actual static launcher screenshot named `preview.png`. Do not change site, workflow, or validator code in a submission. In the PR, explain the license and confirm you have the right to redistribute the theme and screenshot. Omit personal data from screenshots and remove image metadata before submission.

## Initial publication profile

Only color palettes are supported. The ZIP must contain exactly one root `theme.json` (up to 16 KiB; package up to 32 KiB). It must use `ui: "keystone"`, `version: 1`, empty `assets`, and supported Keystone color keys with `#RRGGBB` or `#RRGGBBAA` values. Optional settings: `dark` (boolean or `"system"`) and `customCssEnabled: false`. Other exporter settings must be omitted for this profile. Custom CSS (even disabled), media, and external references are deferred. The screenshot must be a non-animated PNG (up to 2 MiB and 2560 × 1440).

These rules are a publication subset based on launcher source (`603f346e6fe03996b68b3e1df2b76d53fa2dcdac`: `ThemeService`, runtime API `ThemeData`, and Keystone v1 deserializer). They are not a launcher release compatibility matrix. Before merging a real entry, a maintainer must test manual import of the generated package on the intended launcher release in a disposable profile, compare the result to the screenshot, and review licensing and readability. Screenshot validation checks the PNG container and dimensions, not the image's contents or successful decoding.

## Validate and preview

From the site root with Python 3.12:

```sh
python -B -m unittest discover -s scripts -p 'test_theme_catalog.py'
python -B scripts/theme_catalog.py
pnpm build
python -B scripts/theme_catalog.py --output .vitepress/dist
pnpm preview
```

Generate into a fresh build directory. The generator publishes a canonical ZIP made from the validated manifest. The registry records SHA-256 and size of **published** bytes. Both assets use content-addressed paths; use a new version for updates, never replace an existing release. PR CI checks the proposed tree without deployment credentials. The existing production deploy runs the generator only on `master`, before uploading the site. Staging and PR validation do not publish registry/assets. Require PR reviews and the validation check in GitHub branch protection; this change does not configure repository rules. The registry is the only data source for the website's listing.

To withdraw a release, set its `withdrawn` flag to `true` via PR. A fresh production build omits its registry entry and assets. This does not purge Git history, caches, previous hosting deployments, or users' downloaded/installed files. Do not reuse a withdrawn release's ID/version pair. Version reuse, ownership and licensing are review rules in this first cut.

Before expanding to media, decide on immutable object/release storage instead of storing large binaries in Git. Before supporting launcher-driven downloads, share a versioned validation specification and fixtures (or a common implementation) with the launcher and validate downloaded packages before applying them. The site check is not a client-side safety control.
