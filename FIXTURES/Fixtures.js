import { test as base, expect } from '@playwright/test';

import { Loginpage } from '../PAGES/Loginpage.js';
import { Inventory } from '../PAGES/Inventory.js';
import { CartPage } from '../PAGES/CartPage.js';
import envConfig from '../CONFIG/envCONFIG.js';

export const test = base.extend({
  // Environment fixture
  envConfig: async ({}, use) => {
    await use(envConfig);
  },

  // Login page fixture
  loginPage: async ({ page }, use) => {
    const loginPage = new Loginpage(page);

    await use(loginPage);
  },

  // Inventory page fixture
  inventoryPage: async ({ page }, use) => {
    const inventoryPage = new Inventory(page);

    await use(inventoryPage);
  },
  // Cart page fixture
  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  // Auto login fixture
  loggedInPage: async ({ page, loginPage, envConfig }, use) => {
    await page.goto('/');

    await loginPage.login(envConfig.username, envConfig.password);

    await loginPage.verifyLogin();

    await use(page);
  },
});

// export { expect };
