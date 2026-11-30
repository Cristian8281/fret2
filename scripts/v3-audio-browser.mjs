import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://127.0.0.1:8080";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
page.on("pageerror", (error) => errors.push(String(error)));
await page.goto(`${base}/tab/seven-nation-army`, { waitUntil: "networkidle" });
await page.getByRole("heading", { name: "Seven Nation Army" }).waitFor();
const select = page.getByLabel("Main riff tone");
await select.selectOption("distorted");
await page.getByRole("button", { name: "Play" }).click();
await page.waitForTimeout(400);
const heard = await page.evaluate(() => globalThis.__fretLastTone);
if (heard !== "distorted") throw new Error(`tone control played ${heard}`);
await select.selectOption("acoustic");
await page.waitForTimeout(500);
const next = await page.evaluate(() => globalThis.__fretLastTone);
if (next !== "acoustic") throw new Error(`live tone change played ${next}`);

const analysis = await page.evaluate(async () => {
  const audio = await import("/src/lib/fretforge/audio.ts");
  const songs = await import("/src/lib/fretforge/excerpts.ts");
  const song = songs.CHECKED.find((item) => item.slug === "seven-nation-army");
  const program = audio.scheduleSong(song, { tempo: 124, trackIndex: 0, sectionIndex: 0 });
  const events = program.events.filter((event) => event.trackIndex === 0).slice(0, 7);
  const sr = 8000;
  const clicks = audio.renderClicks(events, sr);
  const ctx = new OfflineAudioContext(1, clicks.length, sr);
  const buffer = ctx.createBuffer(1, clicks.length, sr);
  buffer.copyToChannel(clicks, 0);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.connect(ctx.destination);
  src.start();
  const rendered = await ctx.startRendering();
  const onsets = audio.onsetTimes(rendered.getChannelData(0), sr).slice(0, 7);
  const rate = (124 / 60) * 4;
  const expected = [0, 6, 8, 10, 12, 16, 24].map((step) => step / rate);
  const toneNames = ["acoustic", "clean", "distorted"];
  const spectra = toneNames.map((tone) => {
    const samples = audio.renderPluck({ freq: 110, sampleRate: sr, seconds: 0.5, tone, palm: false, velocity: 1, seed: 3 });
    return Array.from(audio.spectrum(samples).slice(0, 64));
  });
  return { onsets, expected, spectra };
});
analysis.onsets.forEach((time, i) => {
  if (Math.abs(time - analysis.expected[i]) > 0.04) throw new Error(`onset ${time} vs ${analysis.expected[i]}`);
});
const distance = (a, b) => {
  const na = a.reduce((sum, n) => sum + n, 0) || 1;
  const nb = b.reduce((sum, n) => sum + n, 0) || 1;
  return a.reduce((sum, n, i) => sum + Math.abs(n / na - b[i] / nb), 0);
};
if (distance(analysis.spectra[0], analysis.spectra[1]) < 0.2) throw new Error("acoustic and clean match");
if (distance(analysis.spectra[1], analysis.spectra[2]) < 0.2) throw new Error("clean and distorted match");
if (errors.length) throw new Error(errors.join("\n"));
console.log(JSON.stringify({ ok: true, tone: next, onsets: analysis.onsets.map((n) => Number(n.toFixed(3))) }));
await browser.close();
