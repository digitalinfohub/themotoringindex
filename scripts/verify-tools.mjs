import { chromium } from "playwright";
import fs from "node:fs";

const base = "http://127.0.0.1:3000";
const dir = "artifacts/tools";
fs.mkdirSync(dir, { recursive: true });

const browser = await chromium.launch({
  env: {
    ...process.env,
    LD_LIBRARY_PATH:
      "/tmp/sysroot/usr/lib/x86_64-linux-gnu:/tmp/sysroot/lib/x86_64-linux-gnu",
  },
});

const results = [];
const errors = [];

async function open(path) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`${path}: ${msg.text()}`);
  });
  page.on("pageerror", (err) => errors.push(`${path}: ${err.message}`));
  const response = await page.goto(base + path, { waitUntil: "networkidle" });
  return { page, response };
}

// Savings
{
  const { page, response } = await open("/tools/savings-calculator");
  const h1 = await page.locator("h1").first().innerText();
  const hero = await page.locator("section, div").filter({ hasText: "Estimated time to your deposit" }).first().innerText();
  await page.screenshot({ path: `${dir}/savings.png`, fullPage: true });
  const range = page.getByLabel("Monthly contribution");
  await range.evaluate((el) => {
    el.value = "0";
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await page.waitForTimeout(300);
  const blockedText = await page.locator("body").innerText();
  results.push({
    page: "savings",
    status: response?.status(),
    h1,
    hero: hero.split("\n").slice(0, 8),
    blockedState: /Not on track/.test(blockedText) && /will not be reached/.test(blockedText),
    hasNaN: /NaN|Infinity|undefined/.test(blockedText),
  });
  await page.close();
}

// Finance
{
  const { page, response } = await open("/tools/finance-calculator");
  const h1 = await page.locator("h1").first().innerText();
  const initial = await page.locator("body").innerText();
  await page.getByLabel("Finance product").selectOption("pcp");
  await page.waitForTimeout(300);
  const pcpText = await page.locator("body").innerText();
  await page.getByLabel("Interest rate (APR)").fill("0");
  await page.waitForTimeout(300);
  const zeroAprText = await page.locator("body").innerText();
  await page.screenshot({ path: `${dir}/finance.png`, fullPage: true });
  results.push({
    page: "finance",
    status: response?.status(),
    h1,
    initialHasBalloon: /Final balloon payment/.test(initial),
    pcpHasBalloon: /Final balloon payment/.test(pcpText) && /Due at the end/.test(pcpText),
    zeroAprNoNaN: !/NaN|Infinity/.test(zeroAprText),
    hasNaN: /NaN|Infinity|undefined/.test(zeroAprText),
  });
  await page.close();
}

// Depreciation
{
  const { page, response } = await open("/tools/depreciation-calculator");
  const h1 = await page.locator("h1").first().innerText();
  const text = await page.locator("body").innerText();
  await page.screenshot({ path: `${dir}/depreciation.png`, fullPage: true });
  results.push({
    page: "depreciation",
    status: response?.status(),
    h1,
    hasTable: /Year-by-year projection/.test(text) && /Loss in year/.test(text),
    hasNaN: /NaN|Infinity|undefined/.test(text),
  });
  await page.close();
}

// Fuel
{
  const { page, response } = await open("/tools/fuel-cost-calculator");
  const h1 = await page.locator("h1").first().innerText();
  await page.getByLabel("Fuel economy").fill("0");
  await page.waitForTimeout(300);
  const text = await page.locator("body").innerText();
  await page.screenshot({ path: `${dir}/fuel.png`, fullPage: true });
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobile.goto(base + "/tools/savings-calculator", { waitUntil: "networkidle" });
  await mobile.screenshot({ path: `${dir}/savings-mobile.png`, fullPage: false });
  results.push({
    page: "fuel",
    status: response?.status(),
    h1,
    zeroEconomyError: /Enter an economy above zero/.test(text),
    hasNaN: /NaN|Infinity|undefined/.test(text),
  });
  await mobile.close();
  await page.close();
}

await browser.close();
console.log(JSON.stringify({ results, errors }, null, 2));
