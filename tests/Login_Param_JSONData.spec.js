import { test, expct } from "@playwright/test";

import { Login } from "../Pages/SauceDemopages/LoginPage.js";
import { readJson } from "../utils/dataReader.js";
import { ROUTES, MESSAGES } from "../utils/constant.js";
import { env } from "../Config/env.config.js";
import { Inventory } from "../Pages/SauceDemopages/InventoryPage.js";




const testdata = readJson("userdata.json");

for (const [key, user] of Object.entries(testdata)) {
  if (user.canLogin) {
    test(`Valid user ${key} can log in`, async ({ page }) => {
      const login = new Login(page);
      const inv = new Inventory(page);
      await login.openurl();
      await login.creditional(user.username, user.password);
      await login.loginclick();
      await inv.logout();
      await login.waitforpage();
    });

  }
  else {
    test(`Invalid user ${key} can log in`, async ({ page }) => {
      const login = new Login(page);

      await login.openurl();
      await login.creditional(user.username, user.password);
      await login.loginclick();
      await login.errormessage(user.expectedmessage);
    })
  }
}
