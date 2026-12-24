// Output that the meigen-sports golden file does not hold: `squircle`, the month pages, and icons with rings, a turn or a disc. A hash for each group.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "vitest";
import { CALENDAR_THEMES, calendarIcon, type CalendarTheme } from "../src/index.ts";
import { MONTH_DESIGNS, monthCalendar } from "../src/month.ts";

const hash = (drawings: string[]) => createHash("sha256").update(drawings.join("\n")).digest("hex").slice(0, 16);
const SCHEMES = ["light", "dark"] as const;
const DATES = [{ month: 1, day: 1, year: 2027 }, { month: 9, day: 30, year: 2026 }, { month: 2, day: 29 }] as const;

const framed = (themes: readonly CalendarTheme[], look: object) =>
  themes.flatMap((theme) => SCHEMES.flatMap((scheme) => DATES.map((date) => calendarIcon({ theme, scheme, ...date, ...look }))));
const without = (...themes: CalendarTheme[]) => CALENDAR_THEMES.filter((theme) => !themes.includes(theme));

const GROUPS: Record<string, () => string[]> = {
  squircle: () => ["en", "ja", "fr"].flatMap((locale) => framed(["squircle"], { locale })),
  "a turn": () => framed(CALENDAR_THEMES, { turn: -8 }),
  "a disc, but for cartoon and desk": () => framed(without("cartoon", "desk"), { housing: "circle" }),
  "rings, but for roll": () => framed(without("roll"), { rings: true }),
  "month pages": () =>
    MONTH_DESIGNS.flatMap((design) =>
      SCHEMES.flatMap((scheme) =>
        [["en", "sunday"], ["ja", "monday"]].flatMap(([locale, weekStart]) =>
          [2, 11, 12].map((month) => monthCalendar({ year: 2026, month, design, scheme, locale, weekStart: weekStart as "sunday", mini: true, notes: { "11-07": "A long note that is cut off after two lines" } }))))),
};

const RECORDED: Record<string, string> = {
  "squircle": "fb443ad12c716c29",
  "a turn": "aa5a5a327fde532e",
  "a disc, but for cartoon and desk": "f1244311a5428810",
  "rings, but for roll": "777088d7d9e75856",
  "month pages": "c62a3fb7264d2369",
};

test.each(Object.keys(GROUPS))("%s: the same bytes as recorded", (name) => {
  assert.equal(hash(GROUPS[name]!()), RECORDED[name]);
});
