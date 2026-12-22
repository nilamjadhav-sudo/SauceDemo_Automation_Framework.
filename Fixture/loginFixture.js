import { test as base, expect } from "@playwright/test";
import { Login } from "../Pages/SauceDemopages/LoginPage.js";
import { env } from "../Config/env.config.js";
import { ROUTES } from "../utils/constant.js";
import { Inventory } from "../Pages/SauceDemopages/InventoryPage.js";

const test = base.extend({
  login: async ({ page }, use) => {
    await use(new Login(page));
  },

  inventory: async ({ page }, use) => {
    const inventory = new Inventory(page);
    await use(inventory);
  },


  loginpage: async ({ page }, use) => {
    const login = new Login(page);
    await login.openurl();
    await login.creditional(env.username.standard, env.password);
    await login.loginclick();
    await expect(page).toHaveURL(ROUTES.INVENTORY);

    await use(page);
  },
});

export { test, expect };
