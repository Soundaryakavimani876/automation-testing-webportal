import { test, expect } from '@playwright/test';
import { SauceDemoPage } from '../pages/saucedemo.page';

test('login to saucedemo with standard_user', async ({ page }) => {
  const s = new SauceDemoPage(page);
  await s.goto();
  await s.login('standard_user', 'secret_sauce');
  // verify inventory page
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.inventory_list')).toBeVisible();
});
