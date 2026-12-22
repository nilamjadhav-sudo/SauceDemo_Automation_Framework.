import { BasePage } from "./Basepage";
import { MESSAGES } from "../../utils/constant";
import { expect } from "@playwright/test";
class Checkout extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.title = page.locator('.title');
    this.firstName = page.locator("#first-name");
    this.lastName = page.locator("#last-name");
    this.zip = page.locator("#postal-code");
    this.cancel = page.locator("#cancel");
    this.continue = page.locator("#continue");

    this.totalPrice = page.locator('//div[@data-test="subtotal-label"]');
    this.tax = page.locator('//div[@data-test="tax-label"]');
    this.total = page.locator('//div[@data-test="total-label"]');
    this.finesh = page.locator("#finish");

    this.backHome = page.locator("#back-to-products");
  }

  async customerDetaild(firstname, lastname, pin) {
    await this.fill(this.firstName, firstname);
    await this.fill(this.lastName, lastname);
    await this.fill(this.zip, pin);
  }

  async cancelButton() {
    await expect(this.cancel).toBeVisible();
    await this.click(this.cancel);
  }

  async continueButton() {
    await expect(this.continue).toBeVisible();
    await this.click(this.continue);
  }

  async fineshButton() {
    await expect(this.finesh).toBeVisible();
    await this.click(this.finesh);
  }

  async validatetitle() {
    await expect(this.title).toHaveText(MESSAGES.CHECKOUT_INFO);
  }
}


export { Checkout };
