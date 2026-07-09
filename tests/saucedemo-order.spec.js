const { test, expect } = require('@playwright/test');
const LoginPage = require('../src/pages/LoginPage');
const InventoryPage = require('../src/pages/InventoryPage');
const CartPage = require('../src/pages/CartPage');
const CheckoutPage = require('../src/pages/CheckoutPage');

test('Complete SauceDemo order flow with POM', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.open();
  await loginPage.login('standard_user', 'secret_sauce');

  await inventoryPage.addBackpackToCart();
  await inventoryPage.openCart();

  await cartPage.checkout();

  await checkoutPage.fillCustomerInfoRandom();
  await checkoutPage.continueCheckout();
  await checkoutPage.finishCheckout();

  await expect(checkoutPage.confirmationMessage).toHaveText('Thank you for your order!');
});
