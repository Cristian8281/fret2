import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const base = process.env.PLAYER_URL ?? "http://127.0.0.1:8080/tab/seven-nation-army";
const outDir = "/opt/cursor/artifacts";
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({
  args: ["--autoplay-policy=no-user-gesture-required"],
});

const failures = [];

function check(name, ok, detail = "") {
  if (!ok) failures.push(`${name}${detail ? `: ${detail}` : ""}`);
  else console.log(`ok ${name}`);
}

const desktop = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const desktopErrors = [];
desktop.on("pageerror", (error) => desktopErrors.push(String(error)));
await desktop.goto(base, { waitUntil: "networkidle" });
await desktop.getByTestId("player-row").waitFor();
await desktop.getByTestId("player-row").evaluate((node) => node.scrollIntoView({ block: "start" }));
await desktop.screenshot({ path: `${outDir}/v6-player-desktop.png` });

const labels = ["Tuning", "Speed", "Loop", "Play", "Tone", "Tracks", "Solo", "Mute", "Count-in", "Metronome", "Export", "Print", "Notes", "Settings"];
for (const label of labels) {
  const count = await desktop.getByTestId("player-row").getByText(label, { exact: true }).count();
  check(`label ${label}`, count === 1, `found ${count}`);
}

await desktop.getByRole("button", { name: "Play", exact: true }).click();
await desktop.waitForFunction(() => window.__fretControls?.playing === true && typeof window.__fretLastTone === "string");
check("play", (await desktop.getByTestId("player-row").getAttribute("data-playing")) === "true");

await desktop.getByRole("button", { name: "Acoustic", exact: true }).click();
await desktop.waitForFunction(() => window.__fretControls?.tone === "acoustic" && window.__fretLastTone === "acoustic");
check("tone acoustic", (await desktop.getByTestId("player-row").getAttribute("data-tone")) === "acoustic");

await desktop.getByRole("button", { name: "Distorted", exact: true }).click();
await desktop.waitForFunction(() => window.__fretControls?.tone === "distorted" && window.__fretLastTone === "distorted");
check("tone distorted", (await desktop.getByTestId("player-row").getAttribute("data-tone")) === "distorted");

await desktop.getByRole("button", { name: "Speed", exact: true }).click();
await desktop.getByRole("button", { name: "150%", exact: true }).click();
await desktop.waitForFunction(() => window.__fretControls?.speed === 150 && document.querySelector("[data-testid='player-row']")?.getAttribute("data-tempo") === "186");
check("speed", (await desktop.getByTestId("player-row").getAttribute("data-speed")) === "150");
check("tempo", (await desktop.getByTestId("player-row").getAttribute("data-tempo")) === "186");

await desktop.getByRole("button", { name: "Loop", exact: true }).click();
await desktop.waitForFunction(() => window.__fretControls?.loop === true);
check("loop", (await desktop.getByTestId("player-row").getAttribute("data-loop")) === "true");

await desktop.getByRole("button", { name: "Mute", exact: true }).click();
await desktop.waitForFunction(() => window.__fretControls?.muted === true);
check("mute", (await desktop.getByTestId("player-row").getAttribute("data-muted")) === "true");

await desktop.getByRole("button", { name: "Solo", exact: true }).click();
await desktop.waitForFunction(() => window.__fretControls?.solo === true);
check("solo", (await desktop.getByTestId("player-row").getAttribute("data-solo")) === "true");

await desktop.getByRole("button", { name: "Pause", exact: true }).click();
await desktop.waitForFunction(() => window.__fretControls?.playing === false);

const beforeCount = await desktop.evaluate(() => window.__fretControls?.clicks ?? 0);
await desktop.getByRole("button", { name: "Count-in", exact: true }).click();
await desktop.getByRole("button", { name: "Play", exact: true }).click();
await desktop.waitForFunction((start) => {
  const controls = window.__fretControls;
  return Boolean(controls && controls.clicks >= start + 4 && controls.playing);
}, beforeCount);
check("count-in", Number(await desktop.getByTestId("player-row").getAttribute("data-clicks")) >= beforeCount + 4);

await desktop.getByRole("button", { name: "Pause", exact: true }).click();
const beforeMetronome = await desktop.evaluate(() => window.__fretControls?.clicks ?? 0);
await desktop.getByRole("button", { name: "Metronome", exact: true }).click();
await desktop.waitForFunction((start) => (window.__fretControls?.clicks ?? 0) >= start + 2, beforeMetronome);
check("metronome", (await desktop.getByTestId("player-row").getAttribute("data-metronome")) === "true");
check("console", desktopErrors.length === 0, desktopErrors.join(" | "));

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
const mobileErrors = [];
mobile.on("pageerror", (error) => mobileErrors.push(String(error)));
await mobile.goto(base, { waitUntil: "networkidle" });
await mobile.getByTestId("player-row").waitFor();
const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
check("mobile overflow", overflow === false, `scrollWidth ${await mobile.evaluate(() => document.documentElement.scrollWidth)}`);
await mobile.getByTestId("player-row").evaluate((node) => node.scrollIntoView({ block: "start" }));
await mobile.screenshot({ path: `${outDir}/v6-player-mobile.png` });
check("mobile console", mobileErrors.length === 0, mobileErrors.join(" | "));

await browser.close();

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("v6 player checks passed");
