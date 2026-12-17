import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium } from "playwright-core";

const baseURL = process.env.BASE_URL || "http://127.0.0.1:3000";
let browser;
before(async () => {
  browser = await chromium.launch({ channel: "chrome" });
});
after(async () => {
  await browser?.close();
});

test("opening sequence, animated previews and on-demand player", async () => {
  const page = await browser.newPage({ baseURL });
  const mp4 = [],
    errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => {
    if (/\.mp4$/i.test(new URL(request.url()).pathname))
      mp4.push(request.url());
  });
  await page.goto("/");
  await page.locator(".opening.ready").waitFor();
  assert.equal(
    await page.locator(".loader-caption").textContent(),
    "Deva Eka Satrio - Start",
  );
  await page.locator(".opening").waitFor({ state: "hidden" });
  await page.locator(".collage").scrollIntoViewIfNeeded();
  await page.locator('.collage img[src$="-loop.webp"]').first().waitFor();
  assert.equal(await page.locator(".collage > div img").count(), 6);
  await page.getByRole("link", { name: /Explore creative/i }).click();
  await page.waitForURL("**/creative");
  await page.locator(".shutter").waitFor({ state: "hidden" });
  assert.equal(await page.locator(".opening").count(), 0);
  await page.locator(".creative a[href='/creative/amv']").click();
  await page.waitForURL("**/creative/amv");
  await page.locator(".shutter").waitFor({ state: "hidden" });
  await page.waitForFunction(() =>
    Array.from(document.querySelectorAll(".gallery img")).some(
      (img) => img.src.endsWith("-loop.webp") && img.naturalWidth > 0,
    ),
  );
  assert.deepEqual(mp4, []);
  await page.locator(".gallery button").first().click();
  await page.waitForFunction(() => {
    const v = document.querySelector("video");
    return v && !v.paused && !v.muted && !v.controls && v.currentTime > 0;
  });
  assert.ok(mp4.length);
  await page.keyboard.press("Space");
  await page.waitForFunction(() => document.querySelector("video").paused);
  await page.keyboard.press("m");
  await page.waitForFunction(() => document.querySelector("video").muted);
  await page.locator(".transport input").fill("3");
  await page.waitForFunction(
    () => Math.abs(document.querySelector("video").currentTime - 3) < 0.2,
  );
  await page.locator('button[aria-label="Fullscreen"]').click();
  await page.waitForFunction(() => document.fullscreenElement !== null);
  await page.keyboard.press("f");
  await page.waitForFunction(() => !document.fullscreenElement);
  const first = await page.locator("video").getAttribute("src");
  await page.keyboard.press("ArrowRight");
  await page.waitForFunction(
    (src) => document.querySelector("video").getAttribute("src") !== src,
    first,
  );
  await page.keyboard.press("Escape");
  await page.locator("video").waitFor({ state: "detached" });
  assert.deepEqual(errors, []);
  await page.close();
});

test("hero, sidebar, shutter and project details", async () => {
  const page = await browser.newPage({ baseURL });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page.waitForSelector(".track[style]");
  await page.locator(".opening").waitFor({ state: "hidden" });
  for (const [width, height] of [
    [320, 640],
    [390, 844],
    [820, 1024],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    const bounds = await page.locator(".marquee").last().boundingBox();
    assert.ok(Math.abs(bounds.y + bounds.height - height) < 1);
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
  }
  await page.mouse.wheel(0, 450);
  await page.waitForFunction(
    () =>
      Math.abs(
        new DOMMatrix(
          getComputedStyle(document.querySelector(".track")).transform,
        ).c,
      ) > 0.01,
  );
  await page.waitForFunction(() => scrollY === 450);
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator("nav a[href='/projects']").hover();
  await page.locator("dialog .cursor-fx.show").waitFor();
  await page.locator("nav a[href='/projects']").click();
  await page.waitForFunction(
    () =>
      Number(getComputedStyle(document.querySelector(".shutter p")).opacity) >
      0,
  );
  assert.ok(
    await page
      .locator(".shutter i")
      .evaluateAll(
        (bars) =>
          bars.length === 12 &&
          bars.every(
            (bar) =>
              Number(getComputedStyle(bar).getPropertyValue("--closed")) === 1,
          ),
      ),
  );
  await page.waitForURL("**/projects");
  await page.locator(".shutter").waitFor({ state: "hidden" });
  assert.equal(await page.evaluate(() => scrollY), 0);
  await page.locator(".cards article").last().locator("a").click();
  await page.waitForURL("**/projects/agent-intelligence-tracker");
  await page.locator(".screens img").first().waitFor();
  await page.locator(".back").click();
  await page.waitForURL("**/projects");
  await page.locator(".back").click();
  await page.waitForURL(baseURL + "/");
  await page.locator(".shutter").waitFor({ state: "hidden" });
  for (const name of ["Ford Digital Academy", "Agent Intelligence Tracker"]) {
    const project = page.getByRole("button", { name: new RegExp(name) });
    await project.hover();
    await page.waitForFunction(
      () =>
        getComputedStyle(document.querySelector(".preview")).opacity === "1",
    );
    await project.click();
    assert.equal(await project.getAttribute("aria-expanded"), "true");
  }
  assert.deepEqual(errors, []);
  await page.close();
});

test("reduced motion and mobile creative navigation", async () => {
  const page = await browser.newPage({
    baseURL,
    reducedMotion: "reduce",
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).tap();
  await page.locator("nav").waitFor();
  assert.equal(
    await page
      .locator(".track")
      .first()
      .evaluate((t) => getComputedStyle(t).transform),
    "none",
  );
  await page.keyboard.press("Escape");
  await page.locator("#navigation").waitFor({ state: "hidden" });
  await page.getByRole("button", { name: "Open menu" }).tap();
  await page.locator("nav a[href='/creative']").tap();
  for (const medium of ["gfx", "amv", "live2d"]) {
    await page.locator(`.creative a[href='/creative/${medium}']`).tap();
    await page.waitForURL(`**/creative/${medium}`);
    await page.locator(".back").tap();
    await page.waitForURL("**/creative");
  }
  await page.close();
});
