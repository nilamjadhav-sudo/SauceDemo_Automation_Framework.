import fs from "fs";
import path from "path";
import os from "os";
import { env } from "../Config/env.config.js";


export default function globleSetup() {
    const dir = path.join(process.cwd(), "reports", "allure-results");
    fs.mkdirSync(dir, { recursive: true });
    const properties = {
        Environment: env.name,
        "BaseURL": env.baseUrl,
        Browser: process.env.Browser || "chromium",
        "Node Version": process.version,
        os: `${os.type()} ${os.release()}`,
        CI: process.env.CI ? "true" : "false",
        "Executed At": new Date().toDateString(),
    }
    const content = Object.entries(properties).map(([key, value]) => `${key} = ${value}`).join("\n");
    fs.writeFileSync(path.join(dir, "environment.properties"), content, "utf-8");
}