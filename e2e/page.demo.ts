// The page: one language to a page, the choices kept in the address, the designs, the code and the months.
import { expect, test } from "@playwright/test";

test("the English page is English and the Japanese page is Japanese, and the picker goes from one to the other", async ({ page }) => {
  await page.goto("/?date=2026-07-17");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { name: "Pick a design, then turn the page" })).toBeVisible();
  expect(await page.locator("main").innerText()).not.toMatch(/デザインを選んで/);
  await page.locator("header kazoku-language-picker button").first().click();
  await page.locator('kazoku-language-picker [data-v="ja"]').click();
  await expect(page).toHaveURL(/\/ja\/index\.html\?date=2026-07-17/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await expect(page.getByRole("heading", { name: "デザインを選んで、ページをめくる" })).toBeVisible();
  expect(await page.locator("#heading, #gallery-heading, #month-heading").allInnerTexts()).not.toContain("Pick a design, then turn the page");
  await page.locator("header kazoku-language-picker button").first().click();
  await page.locator('kazoku-language-picker [data-v="en"]').click();
  await expect(page).toHaveURL(/127\.0\.0\.1:\d+\/index\.html\?date=2026-07-17$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("?lang= in the address, the saved choice and the browser's language open the page in that language", async ({ page, browser, baseURL }) => {
  await page.goto("/?date=2026-07-17&lang=ja");
  await expect(page).toHaveURL(/\/ja\/index\.html\?date=2026-07-17$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await page.goto("/");
  await expect(page).toHaveURL(/\/ja\/index\.html$/);
  await page.goto("/ja/builder.html?lang=en");
  await expect(page).toHaveURL(/\d\/builder\.html$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  const context = await browser.newContext({ baseURL, locale: "ja-JP" });
  const japanese = await context.newPage();
  await japanese.goto("/");
  await expect(japanese.locator("html")).toHaveAttribute("lang", "ja");
  await japanese.locator("header kazoku-language-picker button").first().click();
  await japanese.locator('kazoku-language-picker [data-v="en"]').click();
  await expect(japanese.locator("html")).toHaveAttribute("lang", "en");
  await japanese.reload();
  await expect(japanese.locator("html")).toHaveAttribute("lang", "en");
  await context.close();
});

test("the theme switch changes the icon's colours with the page", async ({ page }) => {
  await page.goto("/?date=2026-07-17&theme=pins");
  const light = await page.locator("#stage svg").innerHTML();
  await page.locator('header kazoku-menu [part="opener"]').click();
  await page.locator('kazoku-theme-switch [data-v="dark"]').click();
  await expect.poll(async () => page.locator("#stage svg").innerHTML()).not.toBe(light);
});

test("housing, rings, turn and preset are kept in the address and come back on a reload", async ({ page }) => {
  await page.goto("/?date=2026-07-17&theme=badge");
  await page.locator('#seg-housing [data-value="circle"]').click();
  await page.locator('#seg-rings [data-value="1"]').click();
  await page.locator('#seg-turn [data-value="-8"]').click();
  await expect(page).toHaveURL(/housing=circle/);
  await expect(page).toHaveURL(/rings=1/);
  await expect(page).toHaveURL(/turn=-8/);
  await expect(page.locator("#stage svg circle").first()).toBeAttached();
  await expect(page.locator("#stage svg ellipse").first()).toBeAttached();
  await expect(page.locator("#stage svg g[transform^='rotate(-8']")).toHaveCount(1);
  await page.reload();
  await expect(page.locator('#seg-housing [data-value="circle"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('#seg-turn [data-value="-8"]')).toHaveAttribute("aria-pressed", "true");
  await page.locator('#seg-preset [data-preset="flat"]').click();
  await expect(page.locator("#stage svg ellipse")).toHaveCount(0);
  await expect(page).not.toHaveURL(/housing=/);
});

test("the gallery has all 18 designs, light and dark, and a tap puts one on the stage", async ({ page }) => {
  await page.goto("/?date=2026-07-17");
  await expect(page.locator("#gallery .tile")).toHaveCount(18);
  await expect(page.locator("#gallery .tile svg")).toHaveCount(36);
  await page.locator('#gallery .tile[data-theme="roll"]').click();
  await expect(page).toHaveURL(/theme=roll/);
  await expect(page.locator('#gallery .tile[data-theme="roll"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('#embed-panel [part="code"]')).toContainText("themes/roll");
});

test("the gallery searches tags in either page language", async ({ page }) => {
  await page.goto("/?date=2026-07-17");
  const search = page.getByLabel("Search designs");
  const tiles = page.locator("#gallery .tile");
  await search.fill("desk calendars");
  await expect(tiles).toHaveCount(3);
  await page.locator('#gallery .tile[data-theme="desk"]').click();
  await expect(page).toHaveURL(/theme=desk/);
  await search.fill("nonesuch-koyomi");
  await expect(tiles).toHaveCount(0);
  await expect(page.locator("#gallery-status")).toHaveText("No designs match your search.");
  await search.clear();
  await expect(tiles).toHaveCount(18);

  await page.goto("/ja/?date=2026-07-17");
  await page.getByLabel("デザインを探す").fill("卓上カレンダー");
  await expect(tiles).toHaveCount(3);
  await expect(page.locator('#gallery .tile[data-theme="desk"]')).toBeVisible();
});

test("the code to copy matches the choices, and Copy answers", async ({ page, context }, testInfo) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => undefined);
  await page.goto("/?date=2026-07-17&theme=squircle&housing=circle&turn=-8");
  await page.locator("#tab-use").click();
  const code = page.locator('#embed-panel [part="code"]');
  await expect(code).toContainText('from "@johnmorrisdotca/koyomi-calendars/themes/squircle"');
  await expect(code).toContainText('housing: "circle"');
  await expect(code).toContainText("turn: -8");
  await expect(code).toContainText("month: 7, day: 17, year: 2026");
  await page.locator('#embed-panel [part="copy"]').click();
  await expect(page.locator("#embed-panel .status")).toContainText(testInfo.project.name.startsWith("webkit") ? /Copied|copy it by hand/ : "Copied");
});

test("the copied turn uses the size, language and scheme of the Japanese demo", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/ja/?date=9999-12-31&embed=turn&size=160");
  await expect(page.getByTestId("next")).toBeDisabled();
  await expect(page.getByTestId("prev")).toBeEnabled();
  await page.locator("#tab-use").click();
  const code = page.locator('#embed-panel [part="code"]');
  await expect(code).toContainText('scheme: "dark", size: 160, locale: "ja"');
  await expect(code).toContainText('to: previousDay(from), // 9999-12-30');
  await page.locator("#tab-browse").click();
  await page.getByTestId("prev").click();
  await expect(page.getByTestId("next")).toBeEnabled();
  await page.goto("/?date=0001-01-01");
  await expect(page.getByTestId("prev")).toBeDisabled();
  await expect(page.getByTestId("next")).toBeEnabled();
});

test("nothing the code section had is gone: Draw it and Turn it, six more ways, four sizes, a picture, Copy, the embed page, the docs and the credit", async ({ page }) => {
  await page.goto("/?date=2026-07-17&theme=squircle&housing=circle&turn=-8");
  await page.locator("#tab-use").click();
  const panel = page.locator("#embed-panel");
  await expect(panel.locator('[role="tab"][aria-selected="true"]')).toHaveText("Draw it");
  await expect(panel.locator('[role="tab"]')).toHaveText(["Draw it", "Turn it", "HTML", "React", "Vue", "Angular", "Svelte", "iframe"]);
  await expect(panel.locator('[part="size-button"]')).toHaveText(["64", "96", "160", "256"]);
  await expect(panel.locator('[part="preview"] svg')).toHaveCount(1);
  await expect(panel.locator('[part="copy"]')).toHaveText("Copy code");
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /^embed\.html\?date=2026-07-17&theme=squircle/);
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/index.html");
  await expect(panel.locator('[part="credits"]')).toContainText("Every drawing is our own");
  await panel.locator('button[data-kind="turn"]').click();
  await expect(panel.locator('[part="code"]')).toContainText("flipCalendar");
  await expect(panel.locator('[part="code"]')).toContainText("turn: -8");
  for (const [kind, needle] of [["html", "cdn.jsdelivr.net/npm/@johnmorrisdotca/koyomi-calendars@"], ["react", "dangerouslySetInnerHTML"], ["vue", "v-html"], ["angular", "bypassSecurityTrustHtml"], ["svelte", "{@html svg}"], ["iframe", "embed.html?date=2026-07-17"]] as const) {
    await panel.locator(`button[data-kind="${kind}"]`).click();
    await expect(panel.locator('[part="code"]'), kind).toContainText(needle);
  }
  await expect(page).toHaveURL(/embed=iframe/);
  await panel.locator('button[data-size="256"]').click();
  await expect(panel.locator('[part="code"]')).toContainText('width="256"');
  await expect(page).toHaveURL(/size=256/);
});

test("the month pages: four designs, the week start and the notes follow the choices", async ({ page }) => {
  await page.goto("/?date=2026-11-02");
  await page.locator('[aria-controls="month-view"]').click();
  await expect(page.locator("#months figure")).toHaveCount(4);
  await expect(page.locator("#months figure").first().locator("svg")).toHaveAttribute("aria-label", "November 2026");
  await expect(page.locator("#months").getByText("Dentist 14:00").first()).toBeAttached();
  await page.locator('#seg-notes [data-value="0"]').click();
  await expect(page.locator("#months").getByText("Dentist 14:00")).toHaveCount(0);
  await page.locator('#seg-week [data-value="monday"]').click();
  await expect(page).toHaveURL(/week=monday/);
  const first = await page.locator('#months figure[data-design="wall"] svg text').filter({ hasText: /^(MON|SUN)$/ }).first().textContent();
  expect(first).toBe("MON");
});

test("the Japanese page draws the months in Japanese, the year before the month", async ({ page }) => {
  await page.goto("/ja/?date=2026-11-02");
  await page.locator('[aria-controls="month-view"]').click();
  await expect(page.locator("#months figure").first().locator("svg")).toHaveAttribute("aria-label", "2026年11月");
  await expect(page.locator("#months").getByText("歯医者 14:00").first()).toBeAttached();
});

test("the docs link leads to the documentation site, in the page's language", async ({ page }) => {
  await page.goto("/");
  const docs = async (href: string) => {
    const link = page.locator(`header nav > a[href="${href}"]`);
    if (await link.isVisible()) await link.click();
    else {
      const menu = page.locator("header kazoku-menu.fam-menu");
      await menu.locator("button.opener").click();
      await menu.locator(`a[href="${href}"]`).click();
    }
  };
  await docs("docs/index.html");
  await expect(page).toHaveURL(/\/docs\/index\.html$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.goto("/ja/");
  await docs("../docs/ja/index.html");
  await expect(page).toHaveURL(/\/docs\/ja\/index\.html$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
});

test("no error is logged on either page", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  for (const path of ["/", "/ja/", "/embed.html", "/docs/index.html", "/docs/ja/index.html"]) await page.goto(path);
  expect(errors).toEqual([]);
});

test("the embed page draws what its address says, and nothing else", async ({ page }) => {
  await page.goto("/embed.html?theme=squircle&date=2026-11-03&scheme=dark");
  await expect(page.locator("#frame svg")).toHaveAttribute("aria-label", "Tuesday Nov 3 2026");
  await page.goto("/embed.html?month=1&date=2026-11-03&design=desk&week=monday");
  await expect(page.locator("#frame svg")).toHaveAttribute("aria-label", /November 2026/);
  await page.goto("/embed.html?date=2026-13-03");
  await expect(page.locator("#frame svg")).toHaveCount(0);
});
