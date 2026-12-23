import envConfig from '../CONFIG/envCONFIG.js';
import { test, expect } from '../FIXTURES/Fixtures.js';
import logger from '../UTILS/logger.js';

test.describe('Login tests', () => {
  test('verify login functionality', async ({ loginPage, envConfig, page }) => {
    await page.goto('/');

    await loginPage.login(envConfig.username, envConfig.password);
    logger.info('Login successful with valid credentials');

    await loginPage.verifyLogin();

    logger.info('Login verification successful, user is on inventory page');
  });
});
test('verify login functionality with invalid credentials', async ({
  loginPage,
  envConfig,
  page,
}) => {
  await page.goto('/');
  await loginPage.login('invalid_user', 'invalid_password');
  await loginPage.verifyLoginFailed();
  await loginPage.verifyLoginFailedText();
  logger.info('Login failed with invalid credentials, error message displayed successfully');
});

test.describe('Cart tests', () => {
  test('verify add to cart functionality', async ({ loggedInPage, inventoryPage }) => {
    logger.info('User is logged in and on inventory page');
    await inventoryPage.verifyInventoryPage();
    logger.info('Inventory page verified successfully');
    await inventoryPage.addToCart();
    logger.info('Items added to cart successfully, cart count verified successfully');
  });
  test('verify cart page functionality', async ({ loggedInPage, cartPage }) => {
    logger.info('User is logged in and on Cart page');
    await cartPage.verifyCartPage();
    logger.info('Cart page verified successfully');
  });
});
