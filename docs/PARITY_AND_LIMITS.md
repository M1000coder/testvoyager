# TestVoyager — parity and limits

TestVoyager is an original, independent, local-first implementation inspired by a
well-known developer-tool category. It shares no name, branding, assets or code
with any existing product, and it is **not** affiliated with or endorsed by anyone.

A single static HTML file cannot honestly reproduce a hosted platform.
This document states exactly where the line is, so nobody is misled.

| Capability area | Status here |
|---|---|
| Driving real browsers (multiple engines, devices, viewports) | Profiles are simulated labels; execution happens in your current browser only. |
| Testing arbitrary external websites | Not possible from a static file (same-origin policy). Tests run against the embedded demo app. |
| Network interception, tracing, video, screenshots | Not included — you get a textual step trace and a Markdown report. |
| Parallel workers, sharding, CI reporters | Not included — tests run sequentially in the page. |
| Auto-waiting / strict locators | Basic immediate assertions; use explicit `wait` steps for timing. |
| Code generation from recording | Generated code preview is real, but there is no recorder. |

## What is genuinely real

Everything listed under *Features* in the README works offline in your browser:
state is persisted in `localStorage`, JSON import/export round-trips your data,
and the domain interactions (editing, querying, or test execution, depending on
the tool) are actually performed — locally.

## What would require a backend

Multi-user sync, real credentials, server-side enforcement, hosted storage,
cross-device access and anything involving other people's browsers all require
a server you operate. If you need those, treat this project as a free prototype
and learning tool, export your JSON, and graduate to a self-hosted stack you control.

## Data and privacy

- No network calls, no analytics, no accounts.
- Data lives only in your browser's `localStorage` for this file/origin.
- Clearing site data deletes it — export JSON backups for anything important.
- Never enter real passwords or secrets into a local simulator.

## Pro upgrade (this version)

- Step editor: goto, click, fill, press, wait, expectText, expectVisible, expectCount — plus Pro assertions **expectValue, expectHidden, expectAttribute, checkA11y**
- **Step recorder**: interact with the demo app and clicks/typing become steps in the selected test
- Real execution against a same-origin embedded demo app, with retries, per-test duration and a live trace
- **Fixture variants** (normal / French copy / deliberately broken copy) so you can prove failures are caught
- **Data-driven runs**: `{{placeholder}}` substitution, one run per JSON row
- Tags + priority, run-failed-only, run-tagged, shuffle order, **run history with flakiness detection**
- **Suite lint** (no assertion, empty target, duplicate names…), **accessibility audit** (lang, labels, alt, headings, button names), **DOM snapshot** baseline + change detection
- Test generator (form validation, cart flow, a11y), simulated mock-API rules with request tester
- Exports: JSON suite, Markdown + **HTML report**, **JUnit XML** for CI, results CSV, full generated `.spec.js` code
- Hardened import (2 MB cap, schema validation, duplicate-id repair, prototype-pollution stripping), keyboard shortcuts, responsive + accessible UI

These additions are genuinely functional locally; they do not change the hosted-platform limits in the table above.

## Engine upgrade (v3)

- **Locators + auto-wait**: CSS, `text=`, `role=button:Name`, `label=`, `testid=`, `placeholder=` engines; strict-mode error when a locator matches several elements; actions and assertions poll for up to 2s and check visibility/enabled state before acting.
- **Your own app**: paste HTML or import a `.html` file (≤500 KB) and it becomes the app under test — steps, recorder, a11y audit, snapshots and mocks all apply to it. It runs sandboxed in the iframe; external URLs still cannot be driven from a static file.
- **Fetch mocking (real, scoped)**: mock rules intercept `fetch()` calls made by the embedded app and answer them, with a request log. XHR, other sites and other browsers are not intercepted.
- **Parallel workers**: 1–4 workers run tests concurrently in separate iframes, with history/flakiness recording. This is in-page parallelism, not CI sharding.
- **Hooks & annotations**: beforeEach steps run before every test; skip/only are honoured by sequential and parallel runs.
- **Trace**: per-step result + DOM text snapshot, viewable in the Engine room and exportable as JSON; PNG screenshot of the app is best-effort (browser may block it for some pages).
- **Code generation**: emits real Playwright Test code (`@playwright/test`, `getByRole`/`getByText`/`getByLabel`/`getByTestId`, `BASE_URL` env). You still need Node + Playwright installed to run it — that part is outside this free single file.