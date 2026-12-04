# Burger Shop — Automated E2E & Smoke Testing Framework

> **Note on Test Results:** Several Smoke and E2E tests are intentionally marked with Playwright's `test.fail()` because they verify real user flows affected by confirmed application bugs (`BUG-01`–`BUG-05`) on the staging environment. Instead of skipping broken flows, `test.fail()` keeps full test coverage active and passes CI while continuously tracking unfixed defects.

Automated end-to-end and smoke test suite for the **Burger Shop** web application (`https://burgershop-stage.qa-academy.eu`), built with **Playwright (JavaScript)**, **Page Object Model (POM)**, **@faker-js/faker**, and **GitHub Actions CI/CD**.

---

## QA Documentation (Test Cases, Test Report & Bug Report)

All manual and automated QA artifacts — including Smoke & E2E Test Cases, Execution Test Report, and detailed Bug Reports — are maintained in Google Sheets:

**[Burger Shop — QA Test Documentation, Test Report & Bug Report](https://docs.google.com/spreadsheets/d/1iBb_3-EReqhRplstmukcCFjfvqKuotspfXIAJ9V8FPE/edit?usp=sharing)**

---

## Tech Stack & Architecture

- **Test Runner:** Playwright Test (`@playwright/test`)
- **Language:** JavaScript (ES Modules)
- **Design Pattern:** Page Object Model (`pages/` + reusable UI components in `pages/components/`)
- **Dynamic Test Data:** `@faker-js/faker` (`utils/testData.js`)
- **Cross-Browser Matrix:** Chromium, Firefox, WebKit (`60` total test executions per full run)
- **CI/CD:** GitHub Actions workflow (`.github/workflows/playwright.yml`) with HTML report artifact upload

---

## Project Structure

```text
Burger Shop JS project/
├── .github/workflows/       # CI/CD pipeline configuration
├── pages/                   # Page Object classes
│   ├── components/          # Reusable UI components (Header, Footer, Cart, Modals)
│   ├── aboutUs.page.js
│   ├── base.page.js
│   ├── burgerShop.page.js
│   ├── contacts.page.js
│   └── menuPlanner.page.js
├── screenshoots/             # Screenshoots of test results
│   ├── CI pipeline.png          
│   └── Excecuted tests.png 
├── tests/
│   ├── smoke/               # 15 Smoke tests (SMK-01 .. SMK-15)
│   └── e2e/                 # 5 End-to-End user flows (E2E-01 .. E2E-05)
|   └── performance/         # Lighthouse performance & accessibility audit (PERF-01)
├── utils/
│   └── testData.js          # Faker data generators (users, calorie profiles, inquiries)
├── playwright.config.js     # Playwright configuration (browsers, baseURL, retries, reporters)
├── package.json
└── README.md
