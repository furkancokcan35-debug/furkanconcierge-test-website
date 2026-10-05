// Usage: node screenshot.mjs <url> [label] [--w=1440] [--h=900] [--full] [--y=0] [--dpr=1]
// Saves to ./temporary screenshots/screenshot-N[-label].png
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const flags = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => {
  const [k, v] = a.slice(2).split('=');
  return [k, v ?? true];
}));
const [url = 'http://localhost:3000', label] = args.filter((a) => !a.startsWith('--'));
const width = Number(flags.w ?? 1440);
const height = Number(flags.h ?? 900);
const dpr = Number(flags.dpr ?? 1);

const dir = path.resolve('temporary screenshots');
fs.mkdirSync(dir, { recursive: true });
const n = fs.readdirSync(dir).filter((f) => f.startsWith('screenshot-')).length + 1;
const out = path.join(dir, `screenshot-${n}${label ? `-${label}` : ''}.png`);

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});
const page = await browser.newPage();
await page.setViewport({ width, height, deviceScaleFactor: dpr, isMobile: width < 768, hasTouch: width < 768 });
await page.goto(url, { waitUntil: 'networkidle0' });
await page.evaluate(() => document.fonts.ready);

if (flags.full) {
  // Walk the page so lazy images load and reveal animations fire.
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.6;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 220));
    }
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 1800));
  await page.screenshot({ path: out, fullPage: true });
} else {
  const y = Number(flags.y ?? 0);
  if (y) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
  }
  await new Promise((r) => setTimeout(r, Number(flags.wait ?? 2200)));
  await page.screenshot({ path: out });
}
await browser.close();
console.log(out);
