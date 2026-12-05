# Ghaith QA

Tests for **Ghaith**, a water sales and delivery app (`com.quarizm.ghaith`): the manual test run, mobile automation with Maestro, and web smoke tests with Playwright.

## What's in this repo

```text
Ghaith-QA\
├── docs\
│   ├── Mobile-Test-Report.pdf     # Test report
│   ├── Bug-Audit-Report.pdf       # Bug audit (18 defects, public copy)
│   ├── Performance-Test-Report.pdf # Load and performance test (public copy)
│   ├── Test-Cases.xlsx            # Test cases (TC-01 → TC-25)
│   └── screenshots\               # Screenshots from the manual run
├── maestro\
│   ├── test-cases\                # One flow per test case in the sheet (TC-XX.yaml)
│   └── regression\                # Full automation by screen: client and delegate
└── playwright\                    # General web smoke checks
```

> The bug audit and performance reports are public copies. Account details, test phone numbers, the server address, and the details of security defects (BUG-009, BUG-011, BUG-015) are removed. The full versions are shared privately with the engineering team.

## Maestro (mobile app)

You need the Maestro CLI and an emulator or device with the app installed.

```cmd
cd maestro\test-cases
maestro test .                          :: all test cases
maestro test . --include-tags=critical  :: critical cases only

cd maestro\regression
run_smoke.bat                           :: quick smoke test
run_all.bat                             :: full regression (client + delegate)
```

Each part has its own README: [test-cases](maestro/test-cases/README.md) and [regression](maestro/regression/README.md).

> ⚠️ The tests sign in with the test account, and some of them place real orders. Read [test-cases/README.md](maestro/test-cases/README.md) before you run them.

## Playwright (web)

General checks that work on any page: it opens without a server error, has a title, has no JavaScript errors or broken images, and does not scroll sideways. Each check runs at a desktop size and a mobile size.

```powershell
cd playwright
npm install
npx playwright install chromium
$env:BASE_URL = "https://your-ghaith-site.com"
npx playwright test
npx playwright show-report
```

To check more pages, add them to `PAGES` in [tests/smoke.spec.ts](playwright/tests/smoke.spec.ts).
