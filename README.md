# TEG#B Playwright tests

Automated tests for the TEG#B banking application (frontend + backend API),
written with Playwright and TypeScript using the Page Object Model and a fluent API style.

## Test suites

| File                             | Type        | What it covers                                                                                                              |
| -------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------- |
| `tests/e2e_tests.spec.ts`        | E2E         | Register in the UI, create a bank account through the API, log in, fill and verify the profile, verify the account, log out |
| `tests/api_tests.spec.ts`        | API         | Login API returns `201` and an `access_token`                                                                               |
| `tests/datadriven_tests.spec.ts` | Data driven | Account balances from `assets/balances.json`, a new user for every balance, account created via API and checked in the UI   |
| `tests/atomic_tests.spec.ts`     | Atomic      | Dashboard header, left menu, home page content, texts, navigation and logout                                                |
| `tests/visual_tests.spec.ts`     | Visual      | Screenshot comparison of the filled profile section                                                                         |

## Project structure

```
.
├── assets/                  test data (balances.json)
├── src/
│   ├── api/                 API client (api_calls.ts) and endpoint paths
│   └── pages/               page objects (login, register, dashboard, ...)
├── tests/                   test files and visual snapshots
├── config.ts                reads environment variables
├── playwright.config.ts     Playwright configuration
├── BUGS.txt                 known defects found during testing
└── .github/workflows/       CI pipeline
```

## Requirements

- Node.js (current LTS)
- npm

## Setup

```bash
npm ci
npx playwright install chromium
```

Create a `.env` file in the project root (copy `.env.example`) and fill in the values:

```
BASE_URL=<frontend url, no trailing slash>
API_URL=<backend url, no trailing slash>
TEGB_USER=<username of an existing test user>
TEGB_PASSWORD=<password of that user>
```

The test user needs a filled profile (name, surname, email, phone, age) and at least
one bank account. The visual test compares against this user's profile, so no other
test should change it.

## Running the tests

```bash
npx playwright test                       # all tests
npx playwright test tests/api_tests.spec.ts   # one file
npx playwright test --ui                  # interactive UI mode
npx playwright test --headed              # watch the browser
npx playwright show-report                # open the HTML report
```

## Known defects

Tests that hit a known application defect are marked with `test.fail()`, so they are
reported as expected failures and the run stays green. When a defect is fixed, the
test starts passing unexpectedly and the marker has to be removed.

- **BUG-1:** the create account API returns `500` for balances with 9 or more integer digits
- **BUG-2:** the Accounts and Transactions menu items are disabled
- **BUG-3:** cancelling profile edit keeps the entered values visible until reload

Details and reproduction steps are in `bugreports` folder `BUGS.txt`, `tegb_menu_bug2.JPG`.

## Visual test

Snapshots are stored in `tests/visual_tests.spec.ts-snapshots/`, one file per
operating system (`-win32`, `-linux`). CI runs on Linux, so the `-linux` baseline is
the one that matters there. To refresh a baseline after an intended UI change:

```bash
npx playwright test visual --project=chromium --update-snapshots
```

## Continuous integration

GitHub Actions (`.github/workflows/playwright.yml`) runs the tests on Chromium for
pushes and pull requests. It needs these repository settings
(Settings, Secrets and variables, Actions):

| Type     | Name            |
| -------- | --------------- |
| Variable | `BASE_URL`      |
| Variable | `API_URL`       |
| Secret   | `TEGB_USER`     |
| Secret   | `TEGB_PASSWORD` |

The HTML report and the raw test results are uploaded as workflow artifacts.

## Notes

- The backend runs on a free hosting tier and can be slow on the first request.
  The configuration uses retries for this.
- Test users are generated with `@faker-js/faker`, so every run registers new users.
