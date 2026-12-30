# Playwright Cucumber BDD Framework

A TypeScript behavior-driven testing framework combining Playwright, Cucumber.js, and the Page Object Model (POM). The framework currently includes:

- UI scenarios for SauceDemo
- API scenarios for Restful Booker
- Reusable Cucumber step definitions and hooks
- Playwright browser and API request contexts
- Cucumber HTML, JSON, and JUnit reports
- Failure screenshots and logging

## Prerequisites

- Node.js 18 or later
- npm
- Playwright browsers

## Installation

```bash
npm install
npx playwright install
```

On a Linux CI agent, install browser system dependencies as well:

```bash
npx playwright install --with-deps
```

## Project Structure

```text
Playwright-cucumber-framework/
├── Executors/
│   ├── API/
│   │   └── BookingApi.ts          # Restful Booker API client
│   ├── Locators/
│   │   ├── LoginPageLocators.ts
│   │   └── SwagPageLocators.ts
│   └── Pages/
│       ├── LoginPage.ts
│       └── SwagPage.ts
├── Tests/
│   ├── Steps/
│   │   ├── API/
│   │   │   └── BookingApiSteps.ts
│   │   ├── CommonSteps.ts
│   │   └── LoginPageSteps.ts
│   └── Stories/
│       ├── API/
│       │   └── BookingApi.feature
│       └── UI/
│           └── Login.feature
├── Utilities/
│   ├── Constants/
│   ├── Helpers/
│   │   ├── BrowserHelper.ts
│   │   ├── LoggerHelper.ts
│   │   ├── ScreenshotHelper.ts
│   │   └── WaitHelper.ts
│   └── Hooks/
│       ├── Hooks.ts
│       └── ScenarioContext.ts
├── scripts/
│   └── generateReport.js
├── Settings.json
├── Bookings.json
├── cucumber.cjs
├── tsconfig.json
├── azure-pipelines.yml
└── package.json
```

## Configuration

### Settings.json

`Settings.json` contains browser, viewport, timeout, URL, test-data, reporting, retry, parallelism, and logging settings.

The current framework configuration includes:

- Chromium, Firefox, and WebKit support
- SauceDemo UI URL
- Restful Booker API URL
- Configured valid/invalid UI users
- API authentication credentials
- Failure screenshot reporting
- Configurable browser and viewport settings

The browser can be selected through `Settings.json` or by setting `BROWSER`:

```bash
BROWSER=firefox npm test
```

PowerShell:

```powershell
$env:BROWSER = "firefox"
npm test
Remove-Item Env:BROWSER
```

Supported values are `chromium`, `firefox`, and `webkit`. Browser settings are loaded from `Settings.json` by `Utilities/Helpers/BrowserHelper.ts`.

### Test Data

- UI credentials are stored under `testData` in `Settings.json`.
- API booking payloads are stored in `Bookings.json`.
- API authentication credentials are stored under `testData.apiUser` in `Settings.json`.

## Build and Run

### Build

Compile TypeScript to `dist/`:

```bash
npm run build
```

### Run all scenarios

The test script builds TypeScript and runs Cucumber:

```bash
npm test
```

### Run in parallel

```bash
npm run test:parallel
```

This passes `--parallel 4` to Cucumber.

### Run with a tag

```bash
npx cucumber-js --tags "@api"
```

The API feature is tagged `@api`. UI scenarios are initialized with a browser; API scenarios initialize a Playwright API request context instead.

### Run a specific feature

```bash
npx cucumber-js Tests/Stories/UI/Login.feature
```

After TypeScript compilation, Cucumber loads compiled step definitions and hooks from `dist/`.

### Type-check

```bash
npm run lint
```

### Watch TypeScript

```bash
npm run watch
```

## Framework Architecture

### Page Objects

Page locators and page behavior are separated:

- `Executors/Locators/*` defines page locators.
- `Executors/Pages/*` contains page actions and extends locator classes.
- `Tests/Steps/*` maps Gherkin steps to page-object and API actions.

For example, `LoginPage` reads UI credentials from `Settings.json`, fills the SauceDemo login form, and submits it.

### API Client

`Executors/API/BookingApi.ts` provides methods for:

- Authentication
- Creating a booking
- Reading a booking
- Updating a booking
- Deleting a booking

API step definitions manage the active response and scenario booking ID through Cucumber world state and `ScenarioContext`.

### Hooks

`Utilities/Hooks/Hooks.ts` provides:

- API request-context setup for `@api` scenarios
- Browser, context, and page setup for non-API scenarios
- Step and scenario logging
- Failure screenshot capture
- Cleanup for browser, context, page, and API resources

The default Cucumber step timeout is 30 seconds.

### Logging

Logging is controlled by `Settings.json`. Logs are written to the configured logging directory, normally `logs/`.

### Failure Screenshots

When a non-API scenario fails and screenshot reporting is enabled, a timestamped screenshot is saved under `reports/screenshots/`.

## Reports

Cucumber writes reports directly during a test run:

- `reports/cucumber-report.html`
- `reports/cucumber-report.json`
- `reports/junit.xml`

Generate a separate Bootstrap-style HTML report from the Cucumber JSON report:

```bash
npm run report
```

The generated report is written to:

```text
reports/index.html
```

Run `npm run report` after a test run that produces `reports/cucumber-report.json`.

## Writing a UI Scenario

1. Add a feature file under `Tests/Stories/UI/`.
2. Add reusable steps in `Tests/Steps/`.
3. Add locators to `Executors/Locators/`.
4. Add page behavior to `Executors/Pages/`.
5. Use the existing Cucumber hooks for browser lifecycle and cleanup.

Example:

```gherkin
Scenario: Successful login
  Given user navigates to login "saucedemo" page
  When user logs in with "validUser" credentials
  Then login page title should be visible
```

## Writing an API Scenario

1. Add or update a feature file under `Tests/Stories/API/`.
2. Tag the feature or scenario with `@api`.
3. Add request behavior to `Executors/API/`.
4. Map Gherkin steps in `Tests/Steps/API/`.
5. Store reusable payloads in `Bookings.json`.

Example:

```gherkin
@api
Feature: Booking API

  Scenario: Request an unknown booking
    When booking 999999999 is requested
    Then the response status should be 404
```

## CI/CD

Azure Pipelines runs on `ubuntu-latest` and:

1. Uses Node.js 22
2. Runs `npm ci`
3. Installs Chromium and Linux dependencies
4. Runs `npm test`
5. Publishes `reports/junit.xml`

The pipeline configuration is in `azure-pipelines.yml`.

## Available npm Scripts

| Script | Description |
| --- | --- |
| `npm run build` | Compile TypeScript |
| `npm run lint` | Run the TypeScript compiler without emitting files |
| `npm test` | Build and run all Cucumber scenarios |
| `npm run test:parallel` | Build and run Cucumber with four workers |
| `npm run test:headless` | Build and run Cucumber with quiet publishing |
| `npm run test:api` | Build and run scenarios tagged `@api` |
| `npm run report` | Generate `reports/index.html` from the Cucumber JSON report |
| `npm run watch` | Recompile TypeScript when source files change |

The browser-specific scripts use `BROWSER` environment variables. Use the shell-specific environment syntax for your operating system.

## Dependencies

- `playwright` - Browser and API automation
- `@playwright/test` - Playwright assertions
- `@cucumber/cucumber` - BDD runner
- `cucumber-html-reporter` - Secondary HTML report generation
- `typescript` - TypeScript compiler

## License

MIT
