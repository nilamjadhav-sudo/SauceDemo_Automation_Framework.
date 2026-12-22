import { BasePage } from "./Basepage";
import { MESSAGES } from "../../utils/constant";
import { expect } from "allure-playwright";

export class Login extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.username = page.locator("#user-name");
    this.password = page.locator("#password");
    this.loginbutton = page.locator("#login-button");
    this.errorMessage = page.locator('[data-test="error"]');
  
  }

  async openurl(path = "/") {
    await this.page.goto(path);
  }

  async creditional(username, password) {
    await this.fill(this.username, username);
    await this.fill(this.password, password);
  }

  async loginclick() {
    await this.click(this.loginbutton);
  }
  async waitforpage() {
    await this.timeout();
  }
  async errormessage(expectedmessage) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText(expectedmessage);
  }
}
