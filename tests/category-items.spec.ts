import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CategoriesPage } from '../pages/CategoriesPage';
import { ItemsPage } from '../pages/ItemsPage';
import { testData } from '../utils/testData';

test.describe('Category creation and item filtering', () => {
  test('should create a category, assign Pizza and Beers, then verify both items are visible after filtering', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const categoriesPage = new CategoriesPage(page);
    const itemsPage = new ItemsPage(page);

    await loginPage.goto();
    await loginPage.login(testData.email, testData.password);
    await loginPage.expectSuccessfulLogin();

    await expect(page.getByText(testData.merchant).first()).toBeVisible();

    await categoriesPage.gotoCategoriesPage();

    await categoriesPage.createCategory(
      testData.categoryName,
      testData.categoryMenus,
      testData.categoryItems
    );

    await categoriesPage.expectCategoryCreated(testData.categoryName);

    await itemsPage.gotoItemsPage();
    await itemsPage.selectCategoryFromFilter(testData.categoryName);
    await itemsPage.expectFilteredItems(testData.categoryItems);
  });
});
