import { test, expect } from '@playwright/test';
import { MenuPlannerPage } from '../../pages/menuPlanner.page.js';
import { BurgerShopPage } from '../../pages/burgerShop.page.js';
import { generateCalorieProfile } from '../../utils/testData.js';

test.describe('E2E: Menu Planner & Calorie Calculation', () => {
  test('E2E-02: Calorie calculation in Menu Planner and adding cart item to planner', async ({ page }) => {
    page.on('dialog', (dialog) => dialog.accept());

    const plannerPage = new MenuPlannerPage(page);
    const profile = generateCalorieProfile();

    await test.step('1. Calculate daily calorie needs in Weight Loss Calculator', async () => {
      await plannerPage.open();
      await plannerPage.verifyPageLoaded();
      await plannerPage.calculateCalorieNeeds(profile);
      await expect(plannerPage.calculatorSection.getByRole('heading', { name: 'Your Calorie Plan' })).toBeVisible();
    });

    await test.step('2. Populate weekly meal plan and calculate weekly calories', async () => {
      await plannerPage.addRandomMeals();
      await plannerPage.calculateWeeklyCalories();
      await expect(plannerPage.totalWeeklyCaloriesText.locator('..')).toHaveText(/Total Weekly Calories:\s*[1-9]\d*\s*kcal/);
    });

    await test.step('3. Add burger from catalog cart into weekly meal plan', async () => {
      const shopPage = new BurgerShopPage(page);
      await shopPage.open();
      await shopPage.openCategory('Burgers');
      await shopPage.addFirstProductToCart();

      const cart = await shopPage.header.openCart();
      await cart.clickAddToPlanner();

      await shopPage.header.goToMenuPlanner();
      await plannerPage.verifyPageLoaded();
    });
  });
});