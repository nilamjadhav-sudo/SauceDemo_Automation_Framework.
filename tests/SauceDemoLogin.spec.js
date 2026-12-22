//import { test, expect } from "@playwright/test";
import { Login } from "../Pages/SauceDemopages/LoginPage.js";
import { ROUTES } from "../utils/constant.js";
import { BasePage } from "../Pages/SauceDemopages/Basepage.js";
import { test, expect } from "../Fixture/loginFixture.js";
import { Inventory } from "../Pages/SauceDemopages/InventoryPage.js";


test("Sauce Demo login with locator", async ({ page }) => {
  await page.goto(ROUTES.LOGIN);
  await page.locator("#user-name").fill("standard_user");
  await page.locator("#password").fill("secret_sauce");
  await page.locator("#login-button").click();
  await page.waitForTimeout(2000);
  await expect(page).toHaveURL(ROUTES.INVENTORY);
});

test("Sauce Demo login with POM", async ({ page }) => {
  const l1 = new Login(page);
  await l1.openurl();
  await l1.creditional("standard_user", "secret_sauce");
  await l1.loginclick();
  await page.waitForTimeout(2000);
  await expect(page).toHaveURL(ROUTES.INVENTORY);
});

test("Sauce Demo login with Fixture", async ({ loginpage }) => { });


