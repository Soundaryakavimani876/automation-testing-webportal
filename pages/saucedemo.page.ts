import { Page } from '@playwright/test';

export class SauceDemoPage {
  readonly page: Page;
  readonly username = '#user-name';
  readonly password = '#password';
  readonly loginButton = '#login-button';

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com', { waitUntil: 'networkidle' });
  }

  async login(user: string, pass: string) {
    await this.page.fill(this.username, user);
    await this.page.fill(this.password, pass);
    await this.page.click(this.loginButton);
  }

  async isLoggedIn() {
    // inventory container appears on successful login
    await this.page.waitForSelector('.inventory_list', { timeout: 5000 });
    return (await this.page.$('.inventory_list')) !== null;
  }
}
