import { BasePage } from "./Basepage";
import { MESSAGES } from "../../utils/constant";
import { expect } from "@playwright/test";
import { equal } from "node:assert";
class Checkout extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.title = page.locator('.title');
    this.firstName = page.locator('//input[@name="firstName"]');
    this.lastName = page.locator('//input[@name="lastName"]');
    this.zip = page.locator("#postal-code");
    this.cancel = page.locator("#cancel");
    this.continue = page.locator("#continue");

    this.totalPrice = page.locator('//div[@data-test="subtotal-label"]');
    this.tax = page.locator('//div[@data-test="tax-label"]');
    this.total = page.locator('//div[@data-test="total-label"]');
    this.finesh = page.locator("#finish");

    this.backHome = page.locator("#back-to-products");
    this.confirmtext = page.locator('.complete-text');
    this.checkoutHeader = page.locator('h2');
  }

  async customerDetail(firstname, lastname, pin) {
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

  async verifycheckouttitle() {
    await expect(this.title).toHaveText(MESSAGES.CHECKOUT_OVERVIEW);
  }

  async verifycheckoutComplete() {
    await expect(this.title).toHaveText(MESSAGES.CHECKOUT_COMPLETE);
  }

  async readitemTotal() {

    const TAX = await this.page.locator('//div[@data-test="tax-label"]').innerText();
    const price = await this.page.locator('//div[@data-test="subtotal-label"]').innerText();
    const Total = await this.page.locator('//div[@data-test="total-label"]').innerText();
    console.log("Item Total is", price);
    console.log("Item Tax ia:", TAX);
    console.log("Total:", Total);
    const tax = Number(TAX.match(/[\d.]+/)[0]);
    const pricetotal = Number(price.match(/[\d.]+/)[0]);
    const totals = Number(Total.match(/[\d.]+/)[0]);
    const expectedsubtotal = tax + pricetotal;
    console.log("Price:", price);
    console.log("Tax:", tax);
    console.log("Total:", totals);
    console.log("Expected Subtotal:", expectedsubtotal);
    expect(totals).toBeCloseTo(expectedsubtotal, 2);

  }

  async clickBackHome() {
    await this.click(this.backHome);

  }

  async ConfirmText() {
    await expect(this.confirmtext).toHaveText(MESSAGES.CONFIRM_TEXT);
  }

  async verifyCheckoutHeader() {
    await expect(this.checkoutHeader).toHaveText(MESSAGES.ORDER_PLACED);
  }
}


export { Checkout };
