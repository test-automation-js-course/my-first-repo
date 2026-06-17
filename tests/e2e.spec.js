import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page.js";
import { InventoryPage } from "../pages/inventory.page.js";
import { CartPage } from "../pages/cart.page.js";
import { CheckoutStepOnePage } from "../pages/checkout.step.one.page.js";
import { CheckoutStepTwoPage } from "../pages/checkout.step.two.page.js";
import { CheckoutCompletePage } from "../pages/checkout.complete.page.js";

test("E2E scenario for purchasing the most expensive item @ui", async ({
  page,
}) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutStepOne = new CheckoutStepOnePage(page);
  const checkoutStepTwo = new CheckoutStepTwoPage(page);
  const checkoutComplete = new CheckoutCompletePage(page);

  await loginPage.open();

  await loginPage.login("standard_user", "secret_sauce");

  const pageTitle = await inventoryPage.getPageTitle();
  expect(pageTitle).toBe("Products");

  const mostExpensiveItem = await inventoryPage.getMostExpensiveItemName();
  await inventoryPage.addItemToCart(mostExpensiveItem);

  await inventoryPage.openCart();

  const cartItems = await cartPage.getCartItemNames();
  expect(cartItems).toContain(mostExpensiveItem);

  await cartPage.goToCheckout();

  await checkoutStepOne.fillUserInfo("Test", "User", "12345");

  await checkoutStepTwo.finishCheckout();

  const completionMessage = await checkoutComplete.getCompletionMessage();
  expect(completionMessage).toBe("Thank you for your order!");
});
