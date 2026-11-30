import { test, expect } from '@playwright/test';
import { BurgerShopPage } from '../../pages/burgerShop.page.js';
import { LoginModal } from '../../pages/components/login.component.js';
import { generateUserData } from '../../utils/testData.js';

test.describe('E2E: Checkout & Order Flows', () => {
  test('E2E-01: Full user registration, two-step login, multi-category selection, and checkout', async ({ page }) => {
    test.fail(true, 'BUG-03: Cart is not cleared and #cart-count remains 2 after submitting an order');

    const shopPage = new BurgerShopPage(page);
    const user = generateUserData();

    await test.step('1. Register a new user and log in', async () => {
      await shopPage.open();
      const registerModal = await shopPage.header.openRegisterModal();
      await registerModal.register(user.fullName, user.email, user.password);

      const loginModal = new LoginModal(page);
      await loginModal.login(user.email, user.password);
      await expect(shopPage.header.userInfoContainer).toBeVisible();
    });

    await test.step('2. Add items from Hot Dogs and Burgers categories', async () => {
      await shopPage.openCategory('Hot Dogs');
      await shopPage.addProductToCart('Chicago Style');

      await shopPage.openCategory('Burgers');
      await shopPage.addFirstProductToCart();
      await shopPage.header.verifyCartCount(2);
    });

    await test.step('3. Complete order checkout', async () => {
      const cart = await shopPage.header.openCart();
      const orderModal = await cart.clickCheckout();

      await orderModal.submitOrder({
        name: user.fullName,
        phone: user.phone,
        address: user.address,
        instructions: user.note,
        paymentMethod: 'Credit Card',
      });

      // Fails due to BUG-03
      await shopPage.header.verifyCartCount(0);
    });
  });

  test('E2E-04: Checkout validation, closing modal, and clearing cart', async ({ page }) => {
    test.fail(true, 'BUG-05: Close button (×) inside order modal (#order-frame) does not close the modal');

    const shopPage = new BurgerShopPage(page);
    let orderModal;

    await test.step('1. Add two hot dogs and open checkout modal', async () => {
      await shopPage.open();
      await shopPage.openCategory('Hot Dogs');
      await shopPage.addProductToCart('Classic Hot Dog');

      const cartOverlay = page.locator('#cart-overlay');
      if (await cartOverlay.isVisible()) {
        await cartOverlay.locator('.close-cart, button').first().click();
        await expect(cartOverlay).toBeHidden();
      }

      await shopPage.addProductToCart('Chili Cheese Dog');

      const cart = await shopPage.header.openCart();
      orderModal = await cart.clickCheckout();
      await expect(orderModal.modal).toBeVisible();
    });

    await test.step('2. Attempt to submit empty checkout form (HTML5 validation)', async () => {
      await orderModal.submitButton.click();
      await expect(orderModal.modal).toBeVisible();
    });

    await test.step('3. Close checkout modal via × button (fails due to BUG-05)', async () => {
      await orderModal.close();
      await expect(orderModal.modal).toBeHidden();
    });
  });
});