# SauceDemo Playwright Automation Framework

Test automation framework for [SauceDemo](https://www.saucedemo.com/), built with Playwright and JavaScript as a personal learning project.

## What it covers

- Login (valid, locked-out, `problem_user`, `performance_glitch_user`)
- Inventory: add to cart, sorting by price
- Cart and the three checkout pages
- Logout
- One end-to-end purchase test
- Known-bug tests for `problem_user`, marked with `test.fail()`

## Project structure

```text
LearnAuto
├── .github/workflows   GitHub Actions pipeline
├── fixtures            Custom Playwright fixtures
├── pages               Page Objects (login, home, cart, checkout pages)
├── testData            JSON test data
├── tests               Spec files
└── playwright.config.js
```

## How it is built

- **Page Object Model:** each page has a class holding its locators and actions.
- **Fixtures:** page objects are created in `fixtures/testFixtures.js`, so tests ask for them by name.
- **Data-driven tests:** scenarios live in JSON files and `forEach` creates one test per entry.
- **Tags:** `@smoke`, `@negative`, `@regression`, `@e2e`, `@sorting`, `@logout`.
- **Locators:** `getByTestId` with `data-test` attributes where possible.

## Run the tests

```bash
npm ci
npx playwright install
npx playwright test
```

Run one group by tag (use quotes in PowerShell):

```bash
npx playwright test --grep "@smoke"
```

Open the report:

```bash
npx playwright show-report
```

## CI/CD

| Trigger | What runs |
|---|---|
| Push | `@smoke` tests |
| Pull request | Full suite |
| Nightly schedule | Full suite |

A Jenkins job also pulls this repository and runs the suite.

## Tests

21 tests in 10 files
