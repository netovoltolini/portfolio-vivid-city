import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: process.env.BROWSER || "chrome",
});
const url = process.env.TEST_URL || "http://localhost:3210";
try {
  for (const [width, height, lang] of [
    [1440, 900, "en"],
    [390, 844, "pt"],
    [320, 650, "pt"],
  ]) {
    const p = await browser.newPage({
      viewport: { width, height },
      hasTouch: width < 500,
      reducedMotion: width < 500 ? "reduce" : "no-preference",
    });
    p.setDefaultTimeout(25000);
    const errors = [];
    p.on("console", (m) => {
      if (m.type() === "error" && /hydrated|hydration/i.test(m.text()))
        errors.push(m.text().slice(0, 200));
    });
    p.on("pageerror", (e) => errors.push(e.message));
    const click = async (s) => p.locator(s).first().click();
    const close = async () => {
      await p.keyboard.press("Escape");
      await p.locator("dialog").waitFor({ state: "hidden" });
    };
    await p.goto(url + (lang === "pt" ? "/pt" : ""), {
      waitUntil: "networkidle",
    });
    await p.locator(".scenery").waitFor();
    await p.waitForFunction(
      () =>
        document.documentElement.lang ===
        document
          .querySelector(".langs a[aria-current=true]")
          .textContent.toLowerCase(),
    );
    assert.equal(await p.locator(".scene img,.scene image").count(), 0);
    await click(".sun");
    await p.locator(".skyline.night").waitFor();
    assert.equal(await p.locator("button.cloud,.drops").count(), 0);
    const petal = p.locator(".petals i").first();
    const playing = () =>
      petal.evaluate((el) => el.getAnimations()[0]?.playState);
    if (width >= 500) {
      assert.equal(await playing(), "running");
      await click(".motionToggle");
      assert.equal(await playing(), "paused");
      await click(".motionToggle");
      assert.equal(await playing(), "running");
    } else {
      assert.equal(await playing(), undefined);
      if (width === 390) {
        await click(".motionToggle");
        await p.waitForFunction(
          () => document.documentElement.dataset.motion === "on",
        );
        assert.equal(await playing(), "running");
        await p.reload({ waitUntil: "networkidle" });
        await p.waitForFunction(
          () => document.documentElement.dataset.motion === "on",
        );
        assert.equal(await playing(), "running");
        await click(".sun");
      }
    }
    await click(".sun");
    await p.waitForTimeout(900);
    await p.screenshot({ path: "../preview-" + width + ".jpg", quality: 85 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    const bots = ["cpp", "sql", "chain", "vector", "claw", "ts"];
    const pulse = async (selector) =>
      p
        .locator(selector)
        .evaluate((el) =>
          el.getAnimations({ subtree: true }).map((a) => a.animationName),
        );
    await p.locator(".bot").hover();
    assert.equal((await pulse(".bot")).includes("hop"), width !== 320);
    await click(".bot");
    await p.locator("dialog input").waitFor();
    await close();
    for (const id of bots) {
      const robot = p.locator(".resident." + id);
      if (width < 500) await robot.tap();
      else {
        await robot.hover();
        assert(
          (await pulse(".resident." + id)).includes(
            id === "chain" ? "swing" : "hop",
          ),
        );
        await robot.focus();
        await p.keyboard.press("Enter");
      }
      await p.waitForURL("**#city/" + id);
      await p.locator(".portrait").waitFor();
      assert(
        await p
          .locator("dialog")
          .evaluate((el) => el.scrollWidth <= el.clientWidth),
      );
      await click("dialog .paths a");
      await p.locator("dialog .flow,dialog section").first().waitFor();
      await close();
    }
    for (const [hub, rooms] of Object.entries({
      smarapd: {
        garage: ["toll", "maps", "tires"],
        office: ["totals", "services"],
      },
      aprende: {
        lab: ["rag", "openclaw"],
        study: ["tutor", "audio", "practice"],
        systems: ["migration", "infra"],
      },
    })) {
      await click(".place." + hub);
      if (width !== 320) {
        await p.waitForSelector(".scene[data-moving=" + hub + "]");
        const entering = p.locator(".interior[data-entering]");
        assert(
          await entering.evaluate(
            (el) =>
              el.inert &&
              el
                .getAnimations()
                .some((a) => a.effect.getKeyframes().some((f) => f.clipPath)),
          ),
        );
      }
      await p.locator(".interior:not([data-entering]) .hall").waitFor();
      for (const [room, stops] of Object.entries(rooms)) {
        await click('.floors a[href$="/' + room + '"]');
        await p.locator(".station." + stops[0] + "Stop .worker").waitFor();
        assert.equal(await p.locator(".station .worker").count(), stops.length);
        const working = await p
          .locator(".worker .leftArm")
          .evaluateAll((arms) =>
            arms.every((arm) =>
              arm.getAnimations().some((a) => a.playState === "running"),
            ),
          );
        assert.equal(working, width !== 320);
        for (const id of stops) {
          const target = p.locator(".station." + id + "Stop");
          if (width < 500) await target.tap();
          else await target.click();
          await p.locator("dialog .flow,dialog section").first().waitFor();
          assert(
            await p
              .locator("dialog")
              .evaluate((el) => el.scrollWidth <= el.clientWidth),
          );
          await click("dialog .bar a:first-child");
          await p.waitForURL("**#city/" + hub + "/" + room);
          await p.locator("dialog").waitFor({ state: "hidden" });
        }
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
      }
      await click(".outside");
      await p.locator(".scene").waitFor();
    }
    await click(".place.smarapd");
    await click(".tollStop");
    await click("section button:nth-child(2)");
    await click("section>button");
    await p.getByText(/ABC1D23/).waitFor();
    await click(".bar>a:first-child");
    await p.waitForURL(/city\/smarapd/);
    await p.locator("dialog").waitFor({ state: "hidden" });
    await click(".tabs a:last-child");
    await p.waitForURL(/portfolio\/smarapd/);
    await p.locator(".list").waitFor({ state: "attached" });
    await close();
    await click('.list a[href$="/aprende"]');
    await click('dialog a[href$="/rag"]');
    await click("section button:nth-child(2)");
    await p.getByText(/Illustrative passage|Trecho ilustrativo/).waitFor();
    await click('dialog a[href$="/openclaw"]');
    await click("section button:nth-child(3)");
    await click("section .quick:last-of-type button:last-child");
    await p.getByText(/Missing answer|Sem gabarito/).waitFor();
    await click("section button:nth-child(4)");
    await p.locator("#checkpoint").press("ArrowRight");
    assert.deepEqual(
      await p.locator(".checkpoint output b").allTextContents(),
      ["136", "100", "36"],
    );
    await click("dialog .langs a[aria-current=false]");
    await p.waitForURL(/portfolio\/openclaw/);
    await p.locator("dialog section").waitFor();
    await close();
    await click(".floating");
    for (const id of ["smarapd", "rag", "openclaw"]) {
      await click(
        "dialog .quick button:nth-child(" +
          (["smarapd", "rag", "openclaw"].indexOf(id) + 1) +
          ")",
      );
      await p.locator('.answer a[href$="/' + id + '"]').waitFor();
    }
    await p.fill("input", "Mars?");
    await p.press("input", "Enter");
    await p.getByText(/supporting evidence|encontrei evidência/).waitFor();
    await p.route("**/api/guide", (r) => r.fulfill({ status: 503 }));
    await click("dialog .quick button");
    await p.getByText(/unavailable|indisponível/).waitFor();
    await click('dialog .quick a[href$="/aprende"]');
    await p.locator("dialog .cards").waitFor();
    await close();
    await click('nav a[href$="/resume"]');
    await p.locator('dialog a[href^="mailto"]').waitFor();
    await close();
    await click('nav a[href$="/contact"]');
    await p.locator('dialog a[href*="github"]').waitFor();
    assert.deepEqual(errors, []);
    console.log("PASS", width, lang);
    await p.close();
  }
} finally {
  await browser.close();
}
