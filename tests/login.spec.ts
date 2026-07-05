import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testData } from '../utils/testData';

test.describe('Login page', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.expectLoginPageVisible();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(testData.email, testData.password);

    await loginPage.expectSuccessfulLogin();
  });

  test('should not login with empty email and empty password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.clickLogin();

    await expect(page.getByText('Password is required', { exact: true })).toBeVisible();
    await loginPage.expectUserStaysOnLoginPage();
  });

  test('should not login with valid email and empty password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.fillEmail(testData.email);
    await loginPage.clickLogin();

    await expect(page.getByText('Password is required', { exact: true })).toBeVisible();
    await loginPage.expectUserStaysOnLoginPage();
  });

  test('should not login with empty email and valid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.fillPassword(testData.password);
    await loginPage.clickLogin();

    await loginPage.expectUserStaysOnLoginPage();
  });

  test('should not login with invalid email format', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('invalid-email-format', testData.password);

    await expect(page.getByText('Invalid email format', { exact: true })).toBeVisible();
    await loginPage.expectUserStaysOnLoginPage();
  });

  test('should not login with valid email and wrong password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(testData.email, 'WrongPassword123!');

    await expect(page.getByText('Incorrect email or password.', { exact: true })).toBeVisible();
    await loginPage.expectUserStaysOnLoginPage();
  });

  test('should not login with non-existing email and valid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('nonexisting.user@tabski.com', testData.password);

    await expect(page.getByText('Incorrect email or password.', { exact: true })).toBeVisible();
    await loginPage.expectUserStaysOnLoginPage();
  });

  test('should mask password input', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.expectPasswordFieldIsMasked();
  });
});
