# Test Plan - Tabski Technical Assignment

## Scope

This test plan covers automated UI testing for the Tabski application.

Covered areas:
- Login page validation
- Successful login flow
- Negative login scenarios
- Category creation
- Assigning items to a category
- Filtering items by newly created category

## Test Environment

- Application URL: https://reporting-qa.tabski.com
- Framework: Playwright
- Language: TypeScript
- Browser: Chromium
- Test Merchant: Zen Sushi

## Test Data

Valid test credentials:
- Email: qa.tester@tabski.com
- Password: Test123!@#

Category name format:
- test-kategorija-milica-[timestamp]

The timestamp is used to make the category name unique and avoid conflicts in the shared QA environment.

## Login Page Test Cases

| ID | Test Scenario | Test Data | Expected Result | Automated |

| TC-LOGIN-001 | Login with valid credentials | Valid email and valid password | User is successfully logged in and Sales Overview page is displayed | Yes |
| TC-LOGIN-002 | Login with empty email and empty password | Empty email, empty password | User remains on login page | Yes |
| TC-LOGIN-003 | Login with valid email and empty password | Valid email, empty password | User remains on login page | Yes |
| TC-LOGIN-004 | Login with empty email and valid password | Empty email, valid password | User remains on login page | Yes |
| TC-LOGIN-005 | Login with invalid email format | Invalid email format, valid password | User remains on login page | Yes |
| TC-LOGIN-006 | Login with valid email and wrong password | Valid email, wrong password | User remains on login page | Yes |
| TC-LOGIN-007 | Login with non-existing email and valid password | Non-existing email, valid password | User remains on login page | Yes |
| TC-LOGIN-008 | Password field should be masked | Password field | Password input type is password | Yes |

## Category and Items Test Cases

| ID | Test Scenario | Expected Result | Automated |

| TC-CAT-001 | Create a new category with unique name | Category is successfully created | To be automated |
| TC-CAT-002 | Assign minimum 2 items to the category | Selected items are assigned to the created category | To be automated |
| TC-ITEMS-001 | Filter items by created category | Exactly 2 assigned items are displayed in the filtered list | To be automated |

## Risks and Notes

- The QA environment is shared between multiple candidates.
- Category names must be unique to avoid conflicts.
- Tests depend on the availability and stability of the shared QA environment.
- Filtering validation depends on the selected items remaining available in the merchant account.