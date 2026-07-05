# Tabski Playwright Technical Assignment

This repository contains automated UI tests for the Tabski QA application.

The tests are written in Playwright using TypeScript and follow the Page Object Model structure.

Additionally, due to a lack of experience in playwright and typescrip ChatGPT was used to complete this assignment.

## Technologies Used

- Playwright
- TypeScript
- Node.js
- npm
- Chromium browser

## Application Under Test

Application URL:

https://reporting-qa.tabski.com

Test merchant:

Zen Sushi

## Test Scope

The automated tests cover the following areas:

### Login

The login test suite covers both positive and negative scenarios:

- Successful login with valid credentials
- Login attempt with empty email and empty password
- Login attempt with invalid email format
- Login attempt with missing password
- Login attempt with incorrect password

Negative login tests include assertions for validation and error messages:

- `Invalid email format`
- `Password is required`
- `Incorrect email or password.`

### Categories and Items

The category and item filtering test covers an end-to-end inventory flow:

- Login with valid credentials
- Navigate to Categories
- Create a new category with a unique name
- Assign the category to both Food Menu and Drink Menu
- Assign two existing items to the category:
  - Pizza
  - Beers
- Navigate to Items
- Open the category/menu filter dropdown
- Expand the menu tree
- Scroll through the Ant Design dropdown list
- Select the newly created category
- Verify that the expected items are visible on the Items page:
  - Pizza
  - Beers

## Project Structure

```text
tabski-playwright-task/
├── pages/
│   ├── LoginPage.ts
│   ├── CategoriesPage.ts
│   └── ItemsPage.ts
├── tests/
│   ├── login.spec.ts
│   └── category-items.spec.ts
├── utils/
│   └── testData.ts
├── playwright.config.ts
├── package.json
└── README.md
```

## Page Object Model

The project uses the Page Object Model approach in order to keep the tests readable and easier to maintain.

Page classes are located in the `pages` folder:

- `LoginPage.ts`
- `CategoriesPage.ts`
- `ItemsPage.ts`

Test data is stored separately in:

```text
utils/testData.ts
```

## Prerequisites

Before running the project locally, make sure you have installed:

- Node.js
- npm
- Git

## Clone the Repository

Clone the project from GitHub:

```bash
git clone <repository-url>
```

Navigate into the project folder:

```bash
cd tabski-playwright-task
```

Replace `<repository-url>` with the actual GitHub repository URL.

## Install Dependencies

Install project dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run only login tests:

```bash
npx playwright test tests/login.spec.ts --headed
```

Run only category and item filtering test:

```bash
npx playwright test tests/category-items.spec.ts --headed
```

Open Playwright HTML report:

```bash
npx playwright show-report
```

## Notes

The category test creates a unique category name during execution to avoid conflicts with existing test data.

The Items category/menu filter uses an Ant Design tree dropdown with virtualized scrolling. The test handles this by expanding the visible menu nodes and scrolling the dropdown before selecting the newly created category.

## Test Result

All tests pass locally.