import { expect, Locator, Page } from '@playwright/test';

export class ItemsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async gotoItemsPage() {
    await this.page.getByRole('link', { name: 'Items' }).click();

    await expect(this.page.getByText('Items').first()).toBeVisible();
  }

  private getCategoryFilter() {
    return this.page
      .locator('.ant-select')
      .filter({ hasText: /^Filter items by category\/menu$/ })
      .first();
  }

  private getOpenDropdown() {
    return this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden)').last();
  }

  async openCategoryFilter() {
    const categoryFilter = this.getCategoryFilter();

    await expect(categoryFilter).toBeVisible({ timeout: 15000 });
    await categoryFilter.click();

    await expect(this.getOpenDropdown()).toBeVisible({ timeout: 15000 });
  }

  async expandMenuNode(dropdown: Locator, menuName: string) {
    const menuNameRegex = new RegExp(menuName.replace(/\s+/g, '\\s*'));

    const menuNode = dropdown
      .locator('.ant-select-tree-treenode')
      .filter({ hasText: menuNameRegex })
      .first();

    await expect(menuNode).toBeVisible({ timeout: 15000 });

    const isClosed = await menuNode.evaluate((element) =>
      element.classList.contains('ant-select-tree-treenode-switcher-close')
    );

    if (isClosed) {
      await menuNode.locator('.ant-select-tree-switcher').click();
      await this.page.waitForTimeout(500);
    }
  }

  async scrollDropdownToBottom(dropdown: Locator) {
    await dropdown.evaluate((root) => {
      const dropdownElement = root as HTMLElement;

      const treeHolder = dropdownElement.querySelector(
        '.ant-select-tree-list-holder'
      ) as HTMLElement | null;

      if (!treeHolder) {
        throw new Error('Tree dropdown holder was not found.');
      }

      treeHolder.scrollTop = treeHolder.scrollHeight;

      treeHolder.dispatchEvent(
        new Event('scroll', {
          bubbles: true,
        })
      );

      treeHolder.dispatchEvent(
        new WheelEvent('wheel', {
          bubbles: true,
          cancelable: true,
          deltaY: 10000,
        })
      );
    });

    await this.page.waitForTimeout(700);
  }

  async selectVisibleTreeNode(dropdown: Locator, categoryName: string) {
    const categoryTreeNode = dropdown
      .locator('.ant-select-tree-treenode', { hasText: categoryName })
      .first();

    await this.scrollDropdownToBottom(dropdown);

    for (let attempt = 0; attempt < 10; attempt++) {
      if ((await categoryTreeNode.count()) > 0 && (await categoryTreeNode.isVisible())) {
        await categoryTreeNode.locator('.ant-select-tree-checkbox').click();
        return;
      }

      await this.scrollDropdownToBottom(dropdown);
    }

    await expect(categoryTreeNode).toBeVisible({ timeout: 5000 });
  }

  async selectCategoryFromFilter(categoryName: string) {
    await this.openCategoryFilter();

    const dropdown = this.getOpenDropdown();

    await this.expandMenuNode(dropdown, 'Food Menu');
    await this.expandMenuNode(dropdown, 'Drink Menu');

    await this.scrollDropdownToBottom(dropdown);

    await this.selectVisibleTreeNode(dropdown, categoryName);
    await this.page.keyboard.press('Escape');
  }

  async expectFilteredItems(expectedItems: string[]) {
    const table = this.page.locator('.ant-table');

    await expect(table).toBeVisible({ timeout: 15000 });

    for (const itemName of expectedItems) {
      await expect(table.getByText(itemName, { exact: true }).first()).toBeVisible({
        timeout: 15000,
      });
    }
  }
}