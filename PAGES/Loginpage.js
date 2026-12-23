import Baseclass from '../BASE/Baseclass.js';
import { expect } from '@playwright/test';
import { envConfig } from '../CONFIG/envCONFIG.js';

export class Loginpage extends Baseclass {
  constructor(page) {
    super(page);
    this.page = page;
    this.username = this.page.locator('#user-name');
    this.password = this.page.locator('#password');
    this.loginButton = this.page.locator('#login-button');
  }
  async login(username, password) {
    await this.fillmethod(this.username, username);
    await this.fillmethod(this.password, password);
    await this.clickmethod(this.loginButton);
  }
  async verifyLogin() {
    await expect(this.page).toHaveURL(/.*inventory.html/);
  }
  async verifyLoginFailed() {
    await expect(this.page.locator("h3[data-test='error']")).toBeVisible();
  }
  async verifyLoginFailedText() {
    const errormsg = await this.page.locator("h3[data-test='error']").textContent();
    console.log('Error message is: ' + errormsg);
  }
}
