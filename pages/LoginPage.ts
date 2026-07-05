import { expect, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/');
  }

  async fillEmail(email: string) {
    await this.page.getByTestId('signin-email-input').fill(email);
  }

  async fillPassword(password: string) {
    await this.page.getByTestId('signin-password-input').fill(password);
  }

  async clickLogin() {
    await this.page.getByTestId('signin-login-btn').click();
  }

  async login(email: string, password: string) {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickLogin();
  }

  async expectLoginPageVisible() {
    await expect(this.page.getByTestId('signin-email-input')).toBeVisible();
    await expect(this.page.getByTestId('signin-password-input')).toBeVisible();
    await expect(this.page.getByTestId('signin-login-btn')).toBeVisible();
  }

  async expectSuccessfulLogin() {
    await expect(this.page).toHaveURL(/sales\/sales-overview/);
    await expect(this.page.getByText('Sales Overview').first()).toBeVisible();
  }

  async expectUserStaysOnLoginPage() {
   await expect(this.page.getByTestId('signin-email-input')).toBeVisible();
   await expect(this.page.getByTestId('signin-password-input')).toBeVisible();
   await expect(this.page.getByTestId('signin-login-btn')).toBeVisible();
  }

  async expectPasswordFieldIsMasked() {
   await expect(this.page.getByTestId('signin-password-input')).toHaveAttribute('type', 'password');
  }
}