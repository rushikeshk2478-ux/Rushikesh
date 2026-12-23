import baseclass from '../BASE/Baseclass.js';
import { expect } from '@playwright/test';
export class Inventory extends baseclass {
  constructor(page) {
    super(page);
    this.page = page;
    this.inventoryHeader = this.page.locator('.title');
    this.addToCartButton = this.page.locator('#add-to-cart-sauce-labs-backpack');
    this.addToCartButton1 = this.page.locator('#add-to-cart-sauce-labs-bike-light');
    this.addToCartButton2 = this.page.locator('#add-to-cart-sauce-labs-fleece-jacket');
    this.addToCartButton3 = this.page.locator('#add-to-cart-sauce-labs-onesie');
    this.cartcount = this.page.locator('.shopping_cart_link');
  }
  async verifyInventoryPage() {
    await expect(this.page).toHaveURL(/.*inventory.html/);
    await expect(this.inventoryHeader).toBeVisible();
  }
  async addToCart() {
    await this.clickmethod(this.addToCartButton);
    await this.clickmethod(this.addToCartButton1);
    await this.clickmethod(this.addToCartButton2);
    await this.clickmethod(this.addToCartButton3);
    const cartcount = await this.cartcount.textContent();
    await expect(this.cartcount).toHaveText('4');
    console.log('Cart count is: ' + cartcount);
  }
}
