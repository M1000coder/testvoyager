# TestVoyager

![TestVoyager hero](assets/hero.png)

**Tests that actually voyage — author, record and really run browser tests against a live demo app, then export code and CI reports.**

Free forever (MIT) · No account · No build step · No tracking · Your data stays in your browser.

![TestVoyager logo](assets/logo.png)

## Quick start

1. Download or clone this repository.
2. Open `index.html` in any modern browser — double-clicking the file is enough.
3. Start working; everything is saved automatically to `localStorage`.
4. Use **Export JSON** for backups or to move a project to another machine, and **Import** to load it back.

Optional local server (nicer URLs, same app):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Features

- Step editor: goto, click, dblclick, hover, fill, type, press, check/uncheck, select, wait, waitFor, expectText/Visible/Hidden/Count/Value/Attribute/Title/Checked/Enabled/Disabled/Class, checkA11y — with **auto-wait, actionability and strict locators** (`text=`, `role=button:Name`, `label=`, `testid=`, `placeholder=`, CSS)
- **Engine room**: test **your own HTML** (paste or import a file), real viewport presets, **1–4 parallel workers**, beforeEach hooks, skip/only annotations, per-step trace viewer + trace JSON, app screenshot (PNG, best-effort)
- **Step recorder**: interact with the demo app and clicks/typing become steps in the selected test
- Real execution against a same-origin embedded demo app, with retries, per-test duration and a live trace
- **Fixture variants** (normal / French copy / deliberately broken copy) so you can prove failures are caught
- **Data-driven runs**: `{{placeholder}}` substitution, one run per JSON row
- Tags + priority, run-failed-only, run-tagged, shuffle order, **run history with flakiness detection**
- **Suite lint** (no assertion, empty target, duplicate names…), **accessibility audit** (lang, labels, alt, headings, button names), **DOM snapshot** baseline + change detection
- Test generator (form validation, cart flow, a11y), mock-API rules that **really intercept `fetch()`** in the embedded app, with a live request log
- Exports: JSON suite, Markdown + **HTML report**, **JUnit XML** for CI, results CSV, full generated `.spec.js` code
- Hardened import (2 MB cap, schema validation, duplicate-id repair, prototype-pollution stripping), keyboard shortcuts, responsive + accessible UI

## Keyboard shortcuts

`Ctrl/⌘ Enter` run all · `/` search · `n` new test

## Architecture

One self-contained `index.html`: inline CSS + vanilla JS. Tests are JSON step lists persisted to `localStorage` (`testvoyager.v1`). The runner loads a demo app into a sandboxed same-origin iframe via `srcdoc` and drives it with DOM APIs, so clicks, typing and assertions genuinely execute — within that embedded page. Run history, mocks and snapshot baselines persist with the suite.

```
.
├── index.html                  # the entire application (HTML + CSS + JS)
├── assets/hero.png             # original hero artwork (1600×900)
├── assets/logo.png             # original logo (512×512)
├── assets/logo.svg             # original vector logo
├── assets/social-preview.png   # social preview (1280×640)
├── docs/PARITY_AND_LIMITS.md   # honest capability comparison
├── tests/test.mjs              # Node test suite (no dependencies)
├── LICENSE                     # MIT
└── README.md
```

All artwork in `assets/` is original and generated for this project; it does not copy any existing product's branding.

## Security & privacy

- No network calls, no analytics, no accounts, no tracking.
- Data lives only in your browser's `localStorage` for this file/origin — clearing site data deletes it, so export JSON backups for anything important.
- Imports are size-capped and schema-validated; prototype-pollution keys are stripped.
- A Content-Security-Policy meta restricts the page to itself; user text is HTML-escaped before rendering.
- Never enter real passwords or secrets into a local simulator.

## Honest limits (parity)

This is an original, independent implementation of a well-known tool *category*.
It deliberately does **not** copy any existing product's name, branding, assets or code,
and it does not claim feature parity with hosted/commercial platforms.
The full comparison lives in [docs/PARITY_AND_LIMITS.md](docs/PARITY_AND_LIMITS.md). Summary:

| Capability area | Status here |
|---|---|
| Driving real browsers (engines, devices, viewports) | Engine profiles are simulated labels; viewport presets really resize the embedded app. Execution happens in your current browser only. |
| Testing arbitrary external websites | Not possible from a static file (same-origin policy). Tests run against the demo app, its variants, or **your own pasted/imported HTML**. |
| Network interception, tracing, video, screenshots | Mock rules really intercept `fetch()` inside the embedded app (with a request log); per-step DOM trace + trace JSON export; best-effort PNG screenshot. No video, no interception outside the iframe. |
| Parallel workers, sharding, CI runners | 1–4 parallel in-page workers (separate iframes); JUnit/CSV/HTML exports let a real CI consume results. No sharding across machines. |
| Auto-waiting / strict locators | Real: 2s auto-wait polling, actionability checks (visible/enabled), strict-mode multi-match errors, `text=`/`role=`/`label=`/`testid=`/`placeholder=` locator engines. |
| Code generation | Generated code targets the **real Playwright Test API** (`@playwright/test`, `getByRole`/`getByLabel`/…); set `BASE_URL` to run it against your deployed app. |

Where this tool goes further than a plain clone: it is free, offline, account-free,
single-file, and adds the Pro tools listed above (audits, exports, safety rules)
that hosted tools often gate behind plans or servers — within the honest limits stated.

## Testing

```bash
node tests/test.mjs
```

The suite checks file integrity, image assets and dimensions, self-containment
(no external scripts/styles), persistence, import/export, the Pro feature surface,
accessibility hooks, and scans for secrets/personal data. No dependencies.

## Roadmap

- Screenshot diffing against a stored baseline
- HAR-style network log export
- Optional local runner bridge (bring your own server)
- More assertions: expectURL-style state checks inside the fixture

## Contributing

Issues and pull requests are welcome. Keep the core promise: one file, free,
offline, no tracking, honest limits. New features should ship with a test in
`tests/test.mjs` and a parity note if they change what the tool claims.

## License

MIT — free to use, copy, modify and distribute. See [LICENSE](LICENSE).

## Engine upgrade (v3)

Verified in a real headless browser (desktop + mobile, console clean): the
demo suite passes 5/5 sequentially and with 3 parallel workers (~180 ms),
the French/broken fixture variants really change the copy, a custom HTML app
becomes the app under test, and its `fetch("/api/products")` is answered by a
mock rule and logged. Generated code now targets the real Playwright Test
API instead of an invented runner.

Honest limits stay: one browser engine (yours), no external sites from a
static file, no video trace. Export the `.spec.js` and run it with a real
runner for those.