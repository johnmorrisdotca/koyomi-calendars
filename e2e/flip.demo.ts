// The page turns, in a real browser, to the right date: forwards and backwards, across a month end, a year end and a leap day, in each of the four ways.
// These tests ask for motion; the config's default is reduced motion, so the demo's own animation runs only here.
import { expect, test, type Page } from "@playwright/test";

test.use({ reducedMotion: "no-preference" });

const WAYS = ["tear-down", "fly-up", "rip-corner", "flip-down"] as const;
const shown = (page: Page) => page.locator("#stage").getAttribute("data-shown");
const label = (page: Page) => page.locator("#stage svg").first().getAttribute("aria-label");

async function turn(page: Page, button: "next" | "prev", to: string): Promise<void> {
  await page.getByTestId(button).click();
  await expect(page.locator("#stage")).toHaveAttribute("data-shown", to);
  await expect(page.locator("#stage svg")).toHaveCount(1);
  await expect(page.locator("#stage [data-koyomi]")).toHaveCount(0);
  await expect(page.locator("#date")).toHaveValue(to);
}

for (const way of WAYS) {
  test(`${way}: forwards and back across a year end`, async ({ page }) => {
    await page.goto(`/?date=2026-12-31&flip=${way}&theme=squircle`);
    expect(await shown(page)).toBe("2026-12-31");
    await turn(page, "next", "2027-01-01");
    expect(await label(page)).toBe("Friday Jan 1 2027");
    await turn(page, "prev", "2026-12-31");
    expect(await label(page)).toBe("Thursday Dec 31 2026");
    expect(page.url()).toContain("date=2026-12-31");
  });

  test(`${way}: across a month end and a leap day, both ways`, async ({ page }) => {
    await page.goto(`/?date=2024-02-28&flip=${way}&theme=pins`);
    await turn(page, "next", "2024-02-29");
    expect(await label(page)).toBe("Thursday Feb 29 2024");
    await turn(page, "next", "2024-03-01");
    await turn(page, "prev", "2024-02-29");
    await turn(page, "prev", "2024-02-28");
    await page.goto(`/?date=2026-02-28&flip=${way}`);
    await turn(page, "next", "2026-03-01");
    await turn(page, "prev", "2026-02-28");
  });
}

test("the page really is in two layers while it turns, and in one when it has", async ({ page }) => {
  await page.goto("/?date=2026-12-31&flip=tear-down");
  await page.getByTestId("next").click();
  await expect(page.locator("#stage [data-koyomi=sheet]")).toHaveCount(1);
  await expect(page.locator("#stage [data-koyomi=base]")).toHaveCount(1);
  await expect(page.locator("#stage").getByRole("img")).toHaveCount(1);
  await expect(page.locator("#stage").getByRole("img")).toHaveAccessibleName("Friday Jan 1 2027");
  await expect(page.locator("#stage")).toHaveAttribute("data-shown", "2027-01-01");
  await expect(page.locator("#stage [data-koyomi]")).toHaveCount(0);
  await page.getByTestId("prev").click();
  await expect(page.locator("#stage [data-koyomi=base]")).toHaveAttribute("aria-hidden", "true");
  await expect(page.locator("#stage").getByRole("img")).toHaveAccessibleName("Thursday Dec 31 2026");
  await expect(page.locator("#stage [data-koyomi]")).toHaveCount(0);
});

test("a failed turn leaves the current drawing and styles intact", async ({ page }) => {
  await page.goto("/");
  const result = await page.evaluate(async () => {
    const path = "/animate.js";
    const { flipCalendar } = (await import(path)) as typeof import("../src/animate.ts");
    const host = document.createElement("div");
    host.style.cssText = "position: static; perspective: 100px";
    host.innerHTML = "<b>Current sheet</b>";
    document.body.append(host);
    const original = host.firstChild;
    const style = host.style.cssText;
    const from = { year: 2026, month: 11, day: 2 };
    const to = { ...from, day: 3 };
    const render = ({ day }: typeof from) => `<b>${day}</b>`;
    const rejected: string[] = [];
    for (const opts of [
      { duration: -1, render },
      { render: () => { throw new Error("Render failed"); } },
    ]) {
      try {
        await flipCalendar(host, { ...opts, from, to, animation: "flip-down", motion: "always" });
      } catch (error) {
        rejected.push((error as Error).name);
      }
      if (host.firstChild !== original || host.style.cssText !== style) return { rejected, intact: false };
    }
    await flipCalendar(host, { render, from, to, motion: "never" });
    return { rejected, intact: host.innerHTML === "<b>3</b>" };
  });
  expect(result).toEqual({ rejected: ["TypeError", "Error"], intact: true });
});

test("two quick taps still end on the right day", async ({ page }) => {
  await page.goto("/?date=2026-12-30&flip=fly-up");
  await page.getByTestId("next").click();
  await page.getByTestId("next").click();
  await expect(page.locator("#stage")).toHaveAttribute("data-shown", "2027-01-01");
  await expect(page.locator("#stage svg")).toHaveCount(1);
  expect(await label(page)).toBe("Friday Jan 1 2027");
});

test("the date field turns the page to a date, back or forward", async ({ page }) => {
  await page.goto("/?date=2026-07-17&flip=rip-corner");
  await page.locator("#date").fill("2026-07-12");
  await expect(page.locator("#stage")).toHaveAttribute("data-shown", "2026-07-12");
  await page.locator("#date").fill("2028-02-29");
  await expect(page.locator("#stage")).toHaveAttribute("data-shown", "2028-02-29");
  expect(await label(page)).toBe("Tuesday Feb 29 2028");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("the new date simply appears: no second layer is ever made", async ({ page }) => {
    await page.goto("/?date=2026-12-31&flip=tear-down");
    await page.getByTestId("next").click();
    await expect(page.locator("#stage")).toHaveAttribute("data-shown", "2027-01-01");
    await expect(page.locator("#stage [data-koyomi]")).toHaveCount(0);
    expect(await label(page)).toBe("Friday Jan 1 2027");
  });
});

test("a design chosen while the page turns stays on the stage", async ({ page }) => {
  await page.goto("/?date=2026-07-17&theme=pins");
  await page.getByTestId("next").click();
  // The turn's end is what would put the old design back, so the checks wait for it. It is kept in an object, or the call would wait for it here.
  const turn = await page.locator('#stage [data-koyomi="sheet"]').evaluateHandle((sheet) => ({ ended: sheet.getAnimations()[0]!.finished.then(() => true, () => false) }));
  await page.locator('#gallery .tile[data-theme="roll"]').click();
  await turn.evaluate((kept) => kept.ended);
  await expect(page.locator("#stage [data-koyomi]")).toHaveCount(0);
  await expect(page.locator("#stage svg")).toHaveAttribute("viewBox", "0 0 320 450");
});
