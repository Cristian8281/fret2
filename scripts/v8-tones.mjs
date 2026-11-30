import { chromium } from "playwright";

const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
const failures = [];
const check = (name, ok, detail = "") => {
  if (!ok) failures.push(`${name}${detail ? `: ${detail}` : ""}`);
  else console.log(`ok ${name}${detail ? ` ${detail}` : ""}`);
};

async function open(slug) {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await page.goto(`http://127.0.0.1:8080/tab/${slug}`, { waitUntil: "networkidle" });
  await page.getByTestId("tone-strip").waitFor();
  return { page, errors };
}

const ever = await open("everlong");
check("everlong sources", (await ever.page.getByTestId("tone-strip").innerText()).includes("Colour and the Shape"));
check("not official knobs", (await ever.page.getByTestId("tone-strip").innerText()).includes("Not the artist's knobs"));
check("not edge crunch", !(await ever.page.getByTestId("tone-strip").innerText()).includes("Edge crunch"));
await ever.page.getByRole("button", { name: "Play", exact: true }).click();
await ever.page.waitForFunction(() => window.__fretPatch?.family === "clean" && window.__fretPatch?.loFi === 4);
const intro = await ever.page.evaluate(() => window.__fretPatch);
check("intro patch", intro.family === "clean", JSON.stringify(intro));
await ever.page.getByRole("button", { name: "Pause", exact: true }).click();
await ever.page.getByRole("button", { name: "Settings", exact: true }).click();
await ever.page.getByRole("button", { name: "Chorus", exact: true }).click();
await ever.page.getByRole("button", { name: "Play", exact: true }).click();
await ever.page.waitForFunction(() => window.__fretPatch?.family === "crunch" && window.__fretPatch?.gain === 6);
const chorus = await ever.page.evaluate(() => window.__fretPatch);
check("chorus patch", chorus.gain === 6, JSON.stringify(chorus));
await ever.page.getByRole("button", { name: "Distorted", exact: true }).click();
await ever.page.waitForFunction(() => window.__fretLastTone === "distorted");
check("distorted override", (await ever.page.evaluate(() => window.__fretLastTone)) === "distorted");
await ever.page.getByRole("button", { name: "Original", exact: true }).click();
await ever.page.waitForFunction(() => window.__fretPatch?.family === "clean" || window.__fretPatch?.family === "crunch");
check("everlong console", ever.errors.length === 0, ever.errors.join(" | "));

const caa = await open("come-as-you-are");
check("small clone", (await caa.page.getByTestId("tone-strip").innerText()).includes("Small Clone"));
check("not fuzz stack", !(await caa.page.getByTestId("tone-strip").innerText()).includes("Fuzz stack"));
const chorusKnob = await caa.page.getByLabel("Chorus").inputValue();
check("chorus knob", chorusKnob === "7", chorusKnob);
await caa.page.getByRole("button", { name: "Play", exact: true }).click();
await caa.page.waitForFunction(() => window.__fretPatch?.chorus === 7 && window.__fretPatch?.family === "clean");
const caaPatch = await caa.page.evaluate(() => window.__fretPatch);
check("caa playback", caaPatch.chorus === 7, JSON.stringify(caaPatch));
await caa.page.getByRole("button", { name: "Acoustic", exact: true }).click();
await caa.page.waitForFunction(() => window.__fretLastTone === "acoustic");
check("acoustic override", (await caa.page.evaluate(() => window.__fretLastTone)) === "acoustic");
check("caa console", caa.errors.length === 0, caa.errors.join(" | "));

await browser.close();
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("v8 tone checks passed");
