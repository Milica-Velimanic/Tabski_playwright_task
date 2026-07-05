import { expect, Page } from '@playwright/test';

export class CategoriesPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async gotoCategoriesPage() {
    await this.page.getByText('Inventory').click();
    await this.page.getByRole('link', { name: 'Categories' }).click();

    await expect(this.page.getByTestId('new-category-btn')).toBeVisible();
  }

  async clickCreateCategory() {
    await this.page.getByTestId('new-category-btn').click();

    await expect(this.page.getByRole('textbox', { name: 'Category Name' })).toBeVisible();
  }

  async fillCategoryName(categoryName: string) {
    await this.page.getByRole('textbox', { name: 'Category Name' }).fill(categoryName);
  }

  async openAssignMenusDropdown() {
    await this.page.getByRole('combobox', { name: 'Assign menus to category' }).click();
  }

  async selectMenu(menuName: string) {
    await this.page
      .locator('[data-testid^="categories-menus-select-item-"]')
      .filter({ hasText: menuName })
      .click();
  }

  async selectMenus(menuNames: string[]) {
    await this.openAssignMenusDropdown();

    for (const menuName of menuNames) {
      await this.selectMenu(menuName);
    }

    await this.page.keyboard.press('Escape');
  }

  async openAssignItemsDropdown() {
    await this.page.getByRole('combobox', { name: 'Assign items to category' }).click();
  }

  async selectItem(itemName: string) {
    await this.page
      .locator('[data-testid^="categories-items-select-"]')
      .filter({ hasText: itemName })
      .click();
  }

  async selectItems(itemNames: string[]) {
    await this.openAssignItemsDropdown();

    for (const itemName of itemNames) {
      await this.selectItem(itemName);
    }

    await this.page.keyboard.press('Escape');
  }

  async saveCategory() {
    await this.page.getByTestId('create-category-btn').click();
  }

  async createCategory(categoryName: string, menus: string[], items: string[]) {
    await this.clickCreateCategory();
    await this.fillCategoryName(categoryName);
    await this.selectMenus(menus);
    await this.selectItems(items);
    await this.saveCategory();
  }

  async expectCategoryCreated(categoryName: string) {
    await expect(this.page.getByText(categoryName).first()).toBeVisible({ timeout: 15000 });
  }
}