import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const outDir = "/opt/cursor/artifacts";
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
const failures = [];
const check = (name, ok, detail = "") => {
  if (!ok) failures.push(`${name}${detail ? `: ${detail}` : ""}`);
  else console.log(`ok ${name}`);
};

async function shot(page, file) {
  await page.getByTestId("player-row").evaluate((node) => {
    const header = document.querySelector("header");
    const top = (header?.getBoundingClientRect().height ?? 0) + 8;
    const y = node.getBoundingClientRect().top + window.scrollY - top;
    window.scrollTo(0, Math.max(0, y));
  });
  await page.waitForTimeout(150);
  await page.screenshot({ path: `${outDir}/${file}` });
}

async function openSong(viewport, slug) {
  const page = await browser.newPage({ viewport });
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await page.goto(`http://127.0.0.1:8080/tab/${slug}`, { waitUntil: "networkidle" });
  await page.getByTestId("player-row").waitFor();
  return { page, errors };
}

async function staffText(page) {
  return page.locator("svg[role='img']").evaluate((node) => node.textContent ?? "");
}

const desktop = { width: 1280, height: 800 };
const mobile = { width: 390, height: 844 };

const ever = await openSong(desktop, "everlong");
check("no chords option", (await ever.page.getByLabel("View").locator("option").allTextContents()).every((text) => !text.startsWith("Chords")));
check("guitar label", (await ever.page.getByTestId("player-row").getAttribute("data-part")) === "Rhythm Guitar");
check("no gtr abbreviation", !(await ever.page.getByTestId("player-row").innerText()).includes("Gtr"));
const rhythmStaff = await staffText(ever.page);
await shot(ever.page, "v7-everlong-rhythm-desktop.png");
await ever.page.getByRole("button", { name: "Play", exact: true }).click();
await ever.page.waitForFunction(() => window.__fretHeard?.length === 1 && window.__fretHeard[0] === "Rhythm Guitar");
await ever.page.getByLabel("Part").selectOption({ label: "Lead Guitar" });
await ever.page.waitForFunction(() => {
  const part = document.querySelector("[data-testid='player-row']")?.getAttribute("data-part");
  const view = document.querySelector("[aria-label='View']")?.selectedOptions?.[0]?.textContent ?? "";
  return part === "Lead Guitar" && view.includes("Lead Guitar") && window.__fretHeard?.length === 1 && window.__fretHeard[0] === "Lead Guitar";
});
const leadStaff = await staffText(ever.page);
check("everlong staff changes", rhythmStaff !== leadStaff);
check("one staff", (await ever.page.locator("svg[role='img']").count()) === 1);
check("everlong console", ever.errors.length === 0, ever.errors.join(" | "));
await shot(ever.page, "v7-everlong-lead-desktop.png");

const everMobile = await openSong(mobile, "everlong");
const overflow = await everMobile.page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
check("everlong mobile overflow", overflow === false);
await everMobile.page.getByLabel("Part").selectOption({ label: "Lead Guitar" });
await everMobile.page.waitForFunction(() => document.querySelector("[data-testid='player-row']")?.getAttribute("data-part") === "Lead Guitar");
await shot(everMobile.page, "v7-everlong-mobile.png");
check("everlong mobile console", everMobile.errors.length === 0, everMobile.errors.join(" | "));

const army = await openSong(desktop, "seven-nation-army");
const riffStaff = await staffText(army.page);
await army.page.getByRole("button", { name: "Play", exact: true }).click();
await army.page.waitForFunction(() => window.__fretHeard?.length === 1 && window.__fretHeard[0] === "Main riff");
await army.page.getByLabel("Part").selectOption({ label: "Power chords" });
await army.page.waitForFunction(() => window.__fretHeard?.length === 1 && window.__fretHeard[0] === "Power chords");
const chordStaff = await staffText(army.page);
check("army staff changes", riffStaff !== chordStaff);
check("army one staff", (await army.page.locator("svg[role='img']").count()) === 1);
await shot(army.page, "v7-sna-desktop.png");
check("army console", army.errors.length === 0, army.errors.join(" | "));

const armyMobile = await openSong(mobile, "seven-nation-army");
const armyOverflow = await armyMobile.page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
check("army mobile overflow", armyOverflow === false);
await armyMobile.page.getByLabel("Part").selectOption({ label: "Power chords" });
await armyMobile.page.waitForFunction(() => document.querySelector("[data-testid='player-row']")?.getAttribute("data-part") === "Power chords");
await shot(armyMobile.page, "v7-sna-mobile.png");
check("army mobile console", armyMobile.errors.length === 0, armyMobile.errors.join(" | "));

await browser.close();
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("v7 part checks passed");
