export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
    this.inventoryList = page.locator('[data-test="inventory-list"]');
    this.addToCartButtons = page.locator("button.btn_inventory");

    this.inventoryItem = page.locator('[data-test="inventory-item"]');
    this.inventoryItemName = page.locator('[data-test="inventory-item-name"]');
    this.inventoryItemPrice = page.locator(
      '[data-test="inventory-item-price"]',
    );
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  async addItemToCart(itemName) {
    const targetItem = this.inventoryItem.filter({ hasText: itemName });
    const addButton = targetItem.locator("button.btn_inventory");
    await addButton.click();
  }

  async openCart() {
    await this.cartIcon.click();
  }

  async getPageTitle() {
    return await this.pageTitle.textContent();
  }

  async sortByPriceHighToLow() {
    await this.sortDropdown.selectOption("hilo");
  }

  async getMostExpensiveItemName() {
    await this.sortByPriceHighToLow();
    const names = await this.inventoryItemName.allTextContents();
    return names[0];
  }
}
