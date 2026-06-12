export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartList = page.locator('[data-test="cart-list"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator(
      '[data-test="continue-shopping"]',
    );
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.cartItemNames = page.locator('[data-test="inventory-item-name"]');
  }

  async goToCheckout() {
    await this.checkoutButton.click();
  }

  async getCartItemNames() {
    return await this.cartItemNames.allTextContents();
  }
}
