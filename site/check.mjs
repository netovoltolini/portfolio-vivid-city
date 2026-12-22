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
    await p.waitForSelector("html[lang=pt] .resident");
    await p.waitForSelector(
      width <= 740 ? ".scenery[viewBox*='840']" : ".scenery",
    );
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({
      path: "../previas/v3-" + width + ".jpg",
      quality: 89,
    });
    if (width === 1366 || width === 390) {
      await p.click(".sun");
      await p.waitForSelector(".skyline.night");
      await p.waitForTimeout(950);
      await p.screenshot({
        path: "../previas/v3-" + width + "night.jpg",
        quality: 89,
      });
      for (const key of [
        "smarapd",
        "aprende",
        "smarapd/office",
        "aprende/study",
        "aprende/systems",
      ]) {
        await p.goto(base + "/pt#city/" + key);
        await p.waitForSelector(".interior");
        await p.waitForTimeout(850);
        await p.screenshot({
          path: "../previas/v3-" + width + key.replace("/", "-") + ".jpg",
          fullPage: true,
          quality: 89,
        });
      }
    }
    await p.close();
  }
} finally {
  await browser.close();
}

