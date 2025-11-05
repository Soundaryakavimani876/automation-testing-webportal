# Playwright tests

This repo contains a small Playwright + TypeScript test setup with example Page Objects and tests.

Quickstart

1. Install dependencies and Playwright browsers

```bash
npm install
npx playwright install
```

2. Run the full test suite

```bash
# Uses BASE_URL env var if set (defaults are provided in playwright.config.ts)
npx playwright test
```

3. Run a single test file (example)

```bash
npx playwright test tests/saucedemo.spec.ts --project=chromium
```

4. Run tests headed (open browser windows)

```bash
npx playwright test --headed
```

5. Open the HTML report after a run

```bash
npx playwright show-report
```

CI (GitHub Actions)

There is a workflow at `.github/workflows/playwright.yml` that installs dependencies, installs Playwright browsers and runs the tests. It also uploads the HTML report as an artifact.

Files of interest

- `playwright.config.ts` — Playwright configuration (projects, baseURL, reporters).
- `tests/home.spec.ts` — Minimal example test (uses example.com).
- `pages/saucedemo.page.ts` — Page Object for https://saucedemo.com.
- `tests/saucedemo.spec.ts` — Test that logs in to SauceDemo with test credentials.
- `.github/workflows/playwright.yml` — CI workflow that runs tests on push/PR.

Notes & tips

- SauceDemo test account used in examples:
	- username: `standard_user`
	- password: `secret_sauce`

- Use fixtures to share authenticated state between tests. Example: create a `tests/fixtures` folder and a custom `test` that logs in once per worker.
- Parameterize credentials and other secrets with environment variables or a secrets manager (do not commit credentials).

Want more?

- I can add a shared `BasePage` class, test fixtures for authenticated sessions, or examples of negative tests (invalid login). Tell me which you'd like next.

Thanks
Soundarya
