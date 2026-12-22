export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigateurl(path = "/") {
    await this.page.goto(path);
  }
  async fill(locator, text) {
    await locator.fill(text);
  }

  async click(locator) {
    await locator.click();
  }

  async timeout() {
    await this.page.waitForTimeout(6000);
  }
}
