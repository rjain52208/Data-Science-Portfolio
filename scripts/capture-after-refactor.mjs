import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const OUT_DIR = path.resolve("public/images/after-refactor");
const BASE_URL = process.env.CAPTURE_BASE_URL || "http://localhost:3000";

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  await page.goto(BASE_URL, { waitUntil: "networkidle" });

  const navbar = page.locator("header.sticky").first();
  await navbar.waitFor({ state: "visible" });
  await navbar.screenshot({ path: path.join(OUT_DIR, "navbar.png") });

  const hero = page.locator("section#home").first();
  await hero.waitFor({ state: "visible" });
  await hero.screenshot({ path: path.join(OUT_DIR, "hero.png") });

  await browser.close();

  // eslint-disable-next-line no-console
  console.log("Saved:", path.join(OUT_DIR, "navbar.png"));
  // eslint-disable-next-line no-console
  console.log("Saved:", path.join(OUT_DIR, "hero.png"));
}

main().catch((e) => {
  // eslint-disable-next-line no-console
  console.error(e);
  process.exit(1);
});

