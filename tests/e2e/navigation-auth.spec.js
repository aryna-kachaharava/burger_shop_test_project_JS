import { test, expect } from '@playwright/test';
import { AboutUsPage } from '../../pages/aboutUs.page.js';
import { BurgerShopPage } from '../../pages/burgerShop.page.js';
import { ContactsPage } from '../../pages/contacts.page.js';
import { LoginModal } from '../../pages/components/login.component.js';
import {
  generateUserData,
  generateContactInquiry,
  generateInvalidCredentials,
} from '../../utils/testData.js';

test.describe('E2E: Navigation, Guest Checkout & Auth Validation', () => {
  test('E2E-03: Navigation via About Us -> catalog -> guest checkout -> Contacts', async ({ page }) => {
    test.fail(true, 'BUG-04: Submitting feedback form on Contacts page redirects to 404 Not Found');

    const aboutPage = new AboutUsPage(page);
    const shopPage = new BurgerShopPage(page);
    const contactsPage = new ContactsPage(page);
    const guest = generateUserData();
    const inquiry = generateContactInquiry();

    await test.step('1. Open About Us and navigate to catalog via header', async () => {
      await aboutPage.open();
      await aboutPage.verifyPageLoaded();
      await aboutPage.header.goToHome();
      await expect(page).toHaveURL(/index\.php/);
    });

    await test.step('2. Complete checkout as a guest (Cash on Delivery)', async () => {
      await shopPage.openCategory('Hot Dogs');
      await shopPage.addProductToCart('Classic Hot Dog');

      const cart = await shopPage.header.openCart();
      const orderModal = await cart.clickCheckout();
      await orderModal.submitOrder({
        name: guest.fullName,
        phone: guest.phone,
        address: guest.address,
        paymentMethod: 'Cash on Delivery',
      });
    });

    await test.step('3. Submit inquiry on Contacts page (fails due to BUG-04)', async () => {
      await contactsPage.open();
      await contactsPage.verifyPageLoaded();
      await contactsPage.sendMessage(
        inquiry.name,
        inquiry.email,
        inquiry.subject,
        inquiry.message
      );
      await expect(contactsPage.nameInput).toHaveValue('');
    });
  });

  test('E2E-05: Empty footer form, invalid login, and switching to Register tab', async ({ page }) => {
    test.fail(true, 'BUG-01: Register tab inside #auth-modal does not switch back from Login form');

    const shopPage = new BurgerShopPage(page);
    const invalidCreds = generateInvalidCredentials();

    await test.step('1. Submit empty footer feedback form', async () => {
      await shopPage.open();
      await shopPage.footer.sendButton.click();
      await expect(shopPage.footer.footerContainer).toBeVisible();
    });

    await test.step('2. Attempt login with invalid credentials', async () => {
      const loginModal = await shopPage.header.openLoginModal();
      await loginModal.login(invalidCreds.email, invalidCreds.password);
      await expect(shopPage.header.userInfoContainer).toBeHidden();
    });

    await test.step('3. Switch to Register tab inside auth modal (fails due to BUG-01)', async () => {
      const loginModal = new LoginModal(page);
      if (!(await loginModal.modal.isVisible())) {
        await shopPage.header.openLoginModal();
      }
      const registerModal = await loginModal.switchToRegisterTab();
      await expect(registerModal.fullNameInput).toBeVisible();
    });
  });
});