// The longest month and weekday names stay on the icon: every language the runtime has, every month, measured as drawn.
import { expect, test } from "@playwright/test";
import { calendarIcon, type CalendarIconOptions } from "../src/index.ts";

const letters = "abcdefghijklmnopqrstuvwxyz";
const codes = [...letters].flatMap((a) => [...letters].flatMap((b) => [a + b, ...[...letters].map((c) => a + b + c)]));
const locales = Intl.DateTimeFormat.supportedLocalesOf(codes);
const housings = ["square", "circle"] as const;

test("every language's month and weekday stay on the card", async ({ page, isMobile }) => {
  test.skip(isMobile, "The drawing is the same at every window size.");
  test.setTimeout(300_000);
  const over: string[] = [];
  for (const locale of locales) {
    const drawn: Array<[string, string, string]> = [];
    for (let month = 1; month <= 12; month += 1) {
      const saturday = 1 + ((6 - new Date(Date.UTC(2026, month - 1, 1)).getUTCDay() + 7) % 7);
      for (const housing of housings) {
        for (const theme of ["squircle", "sun", "roll"] as const) {
          const options: CalendarIconOptions = { theme, month, day: saturday, year: 2026, locale, housing, size: 1024, weekend: "split" };
          drawn.push([`${theme} ${housing} ${locale} ${month}`, calendarIcon(options), calendarIcon({ ...options, housing: "square" })]);
        }
      }
    }
    over.push(...(await page.evaluate((icons) => icons.flatMap(([name, svg, plain]) => {
      document.body.innerHTML = plain!;
      // What the text has to stay inside, in the drawing's own units: the squircle's card, or the whole of a tear-off page.
      const page = document.body.querySelector("svg")!.viewBox.baseVal;
      const card = name!.startsWith("squircle") ? { left: 44, right: 212, top: 0, bottom: page.height } : { left: page.x, right: page.x + page.width, top: page.y, bottom: page.y + page.height };
      document.body.innerHTML = svg!;
      const root = document.body.querySelector("svg")!;
      const toDrawing = root.getScreenCTM()!.inverse();
      return [...root.querySelectorAll(name!.startsWith("squircle") ? '[data-part="month"] text, text[data-part="month"]' : '[data-part="side"] text')].flatMap((text) => {
        const box = text.getBoundingClientRect();
        // A script with no font on this machine is not drawn, and has no box to measure.
        if (box.width === 0) return [];
        const from = new DOMPoint(box.left, box.top).matrixTransform(toDrawing);
        const to = new DOMPoint(box.right, box.bottom).matrixTransform(toDrawing);
        const by = Math.max(card.left - from.x, to.x - card.right, card.top - from.y, to.y - card.bottom);
        return by > 1 ? [`${name} ${text.textContent} ${Math.round(by)}`] : [];
      });
    }), drawn)));
  }
  expect(over).toEqual([]);
});
