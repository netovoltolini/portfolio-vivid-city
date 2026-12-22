import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
const base = process.env.TEST_URL || "http://127.0.0.1:3210";
try {
  for (const [width, height] of [
    [1366, 768],
    [390, 844],
    [768, 1024],
    [320, 640],
    [1440, 900],
  ]) {
    const p = await browser.newPage({ viewport: { width, height } });
    p.on("pageerror", console.error);
    await p.goto(base + "/pt");
    await p.waitForSelector(".resident");
    await p.locator("img").evaluate((i) => i.decode());
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: "../previas/v2-" + width + ".jpg", quality: 89 });
    if (width === 1366 || width === 390)
      for (const key of ["smarapd", "aprende", "sql", "toll"]) {
        await p.goto(base + "/pt#city/" + key);
        await p.waitForTimeout(550);
        await p.screenshot({
          path: "../previas/v2-" + width + key + ".jpg",
          quality: 80,
        });
      }
    await p.close();
  }
} finally {
  await browser.close();
}

