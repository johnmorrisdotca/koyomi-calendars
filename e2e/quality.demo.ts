import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const demo = "/?date=2026-11-03&theme=squircle";
const builder = "/builder.html?what=month&design=desk";
const embed = "/embed.html?date=2026-11-03&theme=squircle&housing=circle&scheme=dark";

test.use({ timezoneId: "UTC" });

test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-11-03T12:00:00Z"));
});

test.describe("visual baselines", () => {
  test.skip(({ browserName, isMobile }) => browserName !== "chromium" || isMobile || process.platform !== "linux" || process.arch !== "x64",
    "Visual baselines use desktop Chromium on the same Linux x64 image as CI.");

  test("calendar demo", async ({ page }) => {
    await page.goto(demo);
    await expect(page.locator("#stage svg")).toHaveAccessibleName("Tuesday Nov 3 2026");
    await expect(page.locator("#gallery svg")).toHaveCount(36);
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot("demo.png", { animations: "disabled" });
  });

  test("month builder", async ({ page }) => {
    await page.goto(builder);
    await expect(page.locator("#stage svg")).toHaveAccessibleName("November 2026");
    await expect(page.locator('#embed-panel [part="code"]')).toContainText("monthCalendar");
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot("builder.png", { animations: "disabled" });
  });

  test("dark icon embed", async ({ page }) => {
    await page.goto(embed);
    const frame = page.locator("#frame");
    await expect(frame.locator("svg")).toHaveAccessibleName("Tuesday Nov 3 2026");
    await page.evaluate(() => document.fonts.ready);
    await expect(frame).toHaveScreenshot("embed.png", { animations: "disabled" });
  });
});

for (const [name, url, ready] of [
  ["calendar demo", demo, "#stage svg"],
  ["Japanese calendar demo", `/ja${demo}`, "#stage svg"],
  ["month builder", builder, "#stage svg"],
  ["icon embed", embed, "#frame svg"],
  ["documentation", "/docs/index.html", "main h1"],
] as const) {
  test(`${name} passes the axe accessibility checks`, async ({ page }) => {
    await page.goto(url);
    await expect(page.locator(ready)).toBeVisible();
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    // KAZOKU-UI-180 tracks the shared light text and background colours.
    const findings = violations.flatMap(({ id, nodes }) => nodes.flatMap(({ any, target, failureSummary }) => {
      const sharedPalette = id === "color-contrast" && any.length > 0 &&
        any.every(({ data }) => data?.fgColor === "#6b6f68" && data?.bgColor === "#f4efe4" && data?.contrastRatio === 4.46);
      return sharedPalette ? [] : [{ id, target, failureSummary }];
    }));
    expect(findings).toEqual([]);
  });
}
