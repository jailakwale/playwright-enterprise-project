# Playwright Enterprise Project

TypeScript Playwright test automation framework for UI and API testing.

The current suite covers:

- UI login and inventory checks against Sauce Demo
- API CRUD-style checks against JSONPlaceholder
- Environment-based configuration for `qa`, `uat`, and `prod`
- Reusable fixtures for config, authenticated UI pages, and API services
- Page Object Model classes for UI screens
- HTML, list, screenshot, video, and trace reporting

## Tech Stack

- Playwright Test
- TypeScript
- Node.js
- dotenv
- ESLint
- Prettier

## Project Structure

```text
api/
  client/
    apiClient.ts          # Generic Playwright API request wrapper
  services/
    user.service.ts       # JSONPlaceholder user API methods
    auth.service.ts       # Example auth service for future authenticated APIs

config/
  config.ts               # Loads the selected environment file
  types.ts                # Environment config types
  env/
    qa.env
    uat.env
    prod.env

data/
  users.json              # UI login test data
  api/users.json          # API create/update payloads

fixtures/
  base.fixture.ts         # Adds config fixture
  auth.fixture.ts         # Provides a logged-in Sauce Demo page
  api.fixture.ts          # Provides APIClient and UserService fixtures

pages/
  base.page.ts            # Shared page object helpers
  login.page.ts           # Sauce Demo login page object
  inventory.page.ts       # Sauce Demo inventory page object

tests/
  login.spec.ts           # Sauce Demo login coverage
  sample.spec.ts          # Base URL smoke check
  sample-test.spec.ts     # Authenticated inventory smoke check
  env-test.spec.ts        # Environment config validation
  api/
    apiFixtureTest.spec.ts
    user.spec.ts
  setup/
    auth.setup.ts         # Global setup that generates storageState.json

playwright.config.ts      # Main Playwright configuration
```

## Prerequisites

- Node.js 18 or newer
- npm

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Environment Configuration

The project loads environment values from `config/env/<env>.env`.

If `ENV` is not provided, the framework defaults to `qa`.

Required variables:

```bash
BASE_URL=https://www.saucedemo.com
API_URL=https://jsonplaceholder.typicode.com
USERNAME=standard_user
PASSWORD=secret_sauce
```

Available environment files:

- `config/env/qa.env`
- `config/env/uat.env`
- `config/env/prod.env`

Note: the current UI tests and global setup are written for Sauce Demo. The `uat` file currently points `BASE_URL` to Playwright TodoMVC, so `npm run test:uat` may require matching test/page-object changes before it is expected to pass.

## Running Tests

Run the default suite with the `qa` environment:

```bash
npm test
```

Run a specific environment:

```bash
npm run test:qa
npm run test:uat
npm run test:prod
```

Run a specific spec file:

```bash
npx playwright test tests/login.spec.ts
npx playwright test tests/api/user.spec.ts
```

Run tests by tag:

```bash
npx playwright test --grep @smoke
npx playwright test --grep @regression
```

## Reports and Artifacts

The Playwright config enables:

- HTML report in `playwright-report/`
- List reporter in the terminal
- Screenshots on failure
- Videos retained on failure
- Traces on first retry
- One retry for failed tests

Open the HTML report:

```bash
npx playwright show-report
```

## Authentication Flow

`tests/setup/auth.setup.ts` runs before the suite. It logs in to Sauce Demo with the selected environment credentials and writes `storageState.json`.

`playwright.config.ts` uses `storageState.json` when it exists, allowing tests to reuse the generated browser session.

For tests that need a page that is already logged in, use the `authPage` fixture from `fixtures/auth.fixture.ts`.

## API Testing Flow

The API layer uses Playwright's `APIRequestContext`.

- `APIClient` wraps common HTTP methods: `get`, `post`, `put`, and `delete`
- `UserService` wraps JSONPlaceholder `/users` endpoints
- `fixtures/api.fixture.ts` creates an API context using `config.apiURL`

JSONPlaceholder is a public mock API. It returns successful responses for create/update/delete requests, but it does not persist data like a real backend.

`AuthService` is currently an example service for a future authenticated API. The active JSONPlaceholder API fixture does not use it because JSONPlaceholder does not provide token authentication.

## Page Object Model

UI interactions are organized under `pages/`:

- `BasePage` contains shared browser-page helpers
- `LoginPage` contains Sauce Demo login selectors and actions
- `InventoryPage` contains Sauce Demo inventory selectors and actions

Tests should prefer page objects over direct selectors when behavior belongs to a page.

## Code Quality

Format and lint configuration are present through:

- `.prettierrc`
- `.eslintrc.js`

Prettier is configured for semicolons and single quotes.

## Common Commands

```bash
npm test                         # Run full suite with qa defaults
npm run test:qa                  # Run with qa env
npm run test:prod                # Run with prod env
npx playwright test --ui         # Open Playwright UI mode
npx playwright show-report       # Open latest HTML report
npx playwright codegen <url>     # Generate Playwright actions
```

## Notes for Future Improvements

- Add npm scripts for linting and formatting.
- Move generated `storageState.json` into an ignored auth/artifacts folder.
- Remove or finish placeholder code in `AuthService` when a real authenticated API is added.
- Consider separate Playwright projects for UI and API tests if they need different setup rules.
