import { test, expect } from "@playwright/test";

test("interactive map opens destination dates and transport details", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "京都的慢",
  );
  await page.getByRole("button", { name: "景點：伏見稻荷大社，第4天" }).click();
  await expect(page.locator("#map-detail")).toContainText("4/27");
  await expect(page.locator("#map-detail")).toContainText("早上可選");
  await page
    .getByRole("button", { name: "交通：京都站到新大阪站，約 13–15 分鐘" })
    .focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#map-detail")).toContainText("JR 東海道新幹線");
  await expect(page.locator("#map-detail a.button")).toHaveAttribute(
    "href",
    /travelmode=transit/,
  );
  await expect(page.locator("#map-detail")).toContainText("4/27");
  expect(errors).toEqual([]);
});

test("all eight day tabs work, routes open a dialog and keyboard navigation works", async ({
  page,
}) => {
  await page.goto("/?day=8");
  await expect(page.locator("#day-panel")).toContainText("把回憶，裝進行李。");
  for (let day = 1; day <= 8; day++) {
    await page.locator(`[data-day="${day}"]`).click();
    await expect(page.locator("#day-panel")).toHaveAttribute(
      "aria-labelledby",
      `day-tab-${day}`,
    );
  }
  await page.locator('[data-day="8"]').focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator('[data-day="1"]')).toBeFocused();
  await page.locator('#day-panel [data-route="haruka"]').click();
  await expect(page.locator("#route-dialog")).toBeVisible();
  await expect(page.locator("#route-dialog")).toContainText("約 75–80 分鐘");
  await page.keyboard.press("Escape");
  await expect(page.locator("#route-dialog")).not.toBeVisible();
});

test("checklist persists locally and sharing retains current selection", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator('[data-check="passport"]').check();
  await expect(page.locator("#check-count")).toHaveText("1 / 6 項準備完成");
  await page.reload();
  await expect(page.locator('[data-check="passport"]')).toBeChecked();
  await page.locator('[data-quick-place="castle"]').click();
  await page.locator("[data-share]").click();
  await expect(page.locator("#share-dialog")).toBeVisible();
  await expect(page.locator("#share-url")).toHaveValue(/spot=castle/);
  await expect(page.locator("#local-share-note")).toContainText("本機預覽");
});

test("calendar downloads and page fits the viewport with a separately scrollable map", async ({
  page,
}) => {
  await page.goto("/");
  const downloadPromise = page.waitForEvent("download");
  await page.locator("#download-calendar").click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/\.ics$/);
  const hasOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > innerWidth,
  );
  expect(hasOverflow).toBe(false);
  for (const image of await page.locator("img").all()) {
    await expect(image).toHaveJSProperty("complete", true);
    expect(await image.evaluate((el) => el.naturalWidth)).toBeGreaterThan(0);
  }
});

test("region filters show the relevant destination shortcuts", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator('[data-region="osaka"]').click();
  await expect(page.locator('[data-quick-place="castle"]')).toBeVisible();
  await expect(page.locator('[data-quick-place="inari"]')).toHaveCount(0);
  await page.locator('[data-region="kyoto"]').click();
  await expect(page.locator('[data-quick-place="inari"]')).toBeVisible();
  await expect(page.locator('[data-quick-place="castle"]')).toHaveCount(0);
});

test("shared links restore the selected destination or transport route", async ({
  page,
}) => {
  await page.goto("/?day=4&spot=inari");
  await expect(page.locator("#map-detail h3")).toHaveText("伏見稻荷大社");
  await expect(page.locator('[data-day="4"]')).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.goto("/?day=5&route=kyoto-osaka");
  await expect(page.locator("#map-detail")).toContainText("告別古都，迎接大阪");
  await expect(page.locator('[data-day="5"]')).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("phone map switches between overview and a horizontally scrollable enlargement", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Phone-specific map controls");
  await page.goto("/");
  const dimensions = () =>
    page
      .locator(".map-scroll")
      .evaluate((el) => ({ visible: el.clientWidth, content: el.scrollWidth }));
  let size = await dimensions();
  expect(size.content).toBeLessThanOrEqual(size.visible);
  await page.locator("#map-zoom").click();
  size = await dimensions();
  expect(size.content).toBeGreaterThan(size.visible);
  await page.locator("#map-zoom").click();
  size = await dimensions();
  expect(size.content).toBeLessThanOrEqual(size.visible);
});

test("confirmed facts show both families, local flight times and the actual accommodations", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator(".travel-disclosure > summary").click();
  await expect(page.locator('[data-flight="mulan-outbound"]')).toContainText(
    "13:35",
  );
  await expect(page.locator('[data-flight="mulan-outbound"]')).toContainText(
    "台灣 UTC+8",
  );
  await expect(page.locator('[data-flight="mulan-outbound"]')).toContainText(
    "日本 UTC+9",
  );
  await expect(page.locator('[data-flight="dodo-return"]')).toContainText(
    "時刻待核對",
  );
  await expect(page.locator('[data-stay="kyoran"]')).toContainText("4/27");
  await expect(page.locator('[data-stay="kyoran"]')).toContainText("晚到");
  await expect(page.locator('[data-stay="eslead"]')).toContainText("5/1");
  await expect(page.locator('[data-stay="eslead"] a').first()).toHaveAttribute(
    "href",
    "https://maps.app.goo.gl/ZaNuvv2fmm45gmmu6",
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
});

test("family filters separate the split-day plans and persist in shared links", async ({
  page,
}) => {
  await page.goto("/?day=5");
  await expect(page.locator("#day-panel")).toContainText(
    "多多家 3 人・環球影城",
  );
  await expect(page.locator("#day-panel")).toContainText(
    "木須龍木蘭家 4 人・海遊館",
  );
  await page.locator('[data-family="dodo"]').click();
  await expect(page.locator("#day-panel .timeline")).toContainText(
    "多多家 3 人・環球影城",
  );
  await expect(page.locator("#day-panel .timeline")).not.toContainText(
    "木須龍木蘭家 4 人・海遊館",
  );
  await expect(page).toHaveURL(/family=dodo/);
  await page.reload();
  await expect(page.locator('[data-family="dodo"]')).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.locator('[data-family="mulan"]').click();
  await expect(page.locator("#day-panel .timeline")).toContainText(
    "木須龍木蘭家 4 人・海遊館",
  );
  await expect(page.locator("#day-panel .timeline")).not.toContainText(
    "多多家 3 人・環球影城",
  );
  await page
    .locator('#day-panel .day-side [data-show-place="kaiyukan"]')
    .click();
  await expect(page.locator("#map-detail h3")).toHaveText("海遊館");
  await expect(page.locator("#map-detail")).toContainText("官方購票資訊");
});
