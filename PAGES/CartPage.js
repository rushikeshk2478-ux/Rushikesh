import Baseclass from '../BASE/Baseclass';
import { expect } from '@playwright/test';

export class CartPage extends Baseclass {
  constructor(page) {
    super(page);
    this.page = page;
    this.cartHeader = this.page.locator('.title');
    this.pagelogo = this.page.locator('.app_logo');
    this.checkoutButton = this.page.locator('#checkout');
  }
  async verifyCartPage() {
    await this.page.locator('.shopping_cart_link').click();
    await expect(this.page).toHaveURL(/.*cart.html/);
    await expect(this.cartHeader).toBeVisible();
    await expect(this.pagelogo).toBeVisible();
    await expect(this.checkoutButton).toBeVisible();
  }
}
