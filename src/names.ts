// The names of the themes: a list of words, no drawing. Importing this pulls in none of the drawings.

import { CALENDAR_THEME_TAGS, TAGS } from "./theme-tags.ts";

export { CALENDAR_THEME_TAGS, TAGS } from "./theme-tags.ts";
export type { CalendarThemeTag } from "./theme-tags.ts";

/**
 * The 18 designs, by name.
 *
 * The order is the order the demo shows them in.
 * @example
 * ```ts
 * import { CALENDAR_THEMES } from "@johnmorrisdotca/koyomi-calendars";
 *
 * console.log(CALENDAR_THEMES.length, CALENDAR_THEMES[0]);
 * ```
 */
export const CALENDAR_THEMES = ["pins", "loops", "shadow", "heavy", "cartoon", "flip", "stack", "line", "curl", "soft", "desk", "thin", "frame", "badge", "sun", "roll", "plain", "squircle"] as const;

/**
 * One of the names in `CALENDAR_THEMES`.
 * @example
 * ```ts
 * import { calendarIcon, type CalendarTheme } from "@johnmorrisdotca/koyomi-calendars";
 *
 * const theme: CalendarTheme = "squircle";
 * console.log(calendarIcon({ month: 11, day: 3, theme }).startsWith("<svg"));
 * ```
 */
export type CalendarTheme = (typeof CALENDAR_THEMES)[number];
/**
 * Each design's name for a picker, in English, Japanese, French and Spanish.
 * @example
 * ```ts
 * import { CALENDAR_THEME_LABELS } from "@johnmorrisdotca/koyomi-calendars";
 *
 * console.log(CALENDAR_THEME_LABELS.squircle.en);
 * ```
 */
export const CALENDAR_THEME_LABELS: Record<CalendarTheme, { en: string; ja: string; fr: string; es: string }> = {
  pins: { en: "Pins", ja: "ピン留め", fr: "Punaises", es: "Chinchetas" },
  loops: { en: "Loops", ja: "リング綴じ", fr: "Anneaux", es: "Anillas" },
  shadow: { en: "Long shadow", ja: "長い影", fr: "Ombre longue", es: "Sombra larga" },
  heavy: { en: "Heavy", ja: "極太", fr: "Épais", es: "Grueso" },
  cartoon: { en: "Cartoon", ja: "マンガ風", fr: "Bande dessinée", es: "Cómic" },
  flip: { en: "Flip", ja: "フリップ", fr: "À rabat", es: "Abatible" },
  stack: { en: "Stack", ja: "重ね", fr: "Pile", es: "Pila" },
  line: { en: "Line", ja: "線画", fr: "Trait", es: "Trazo" },
  curl: { en: "Curl", ja: "角めくれ", fr: "Coin corné", es: "Esquina doblada" },
  soft: { en: "Soft", ja: "やわらか", fr: "Doux", es: "Suave" },
  desk: { en: "Desk", ja: "月間パッド", fr: "Sous-main", es: "De escritorio" },
  thin: { en: "Thin", ja: "細字", fr: "Fin", es: "Fino" },
  frame: { en: "Frame", ja: "四色枠", fr: "Cadre", es: "Marco" },
  badge: { en: "Badge", ja: "バッジ", fr: "Badge", es: "Insignia" },
  sun: { en: "Sun disc", ja: "日の丸", fr: "Disque solaire", es: "Disco solar" },
  roll: { en: "Wall roll", ja: "壁掛け日めくり", fr: "Éphéméride murale", es: "Taco de pared" },
  plain: { en: "Plain", ja: "無地", fr: "Uni", es: "Liso" },
  squircle: { en: "Squircle", ja: "角丸タイル", fr: "Carré arrondi", es: "Cuadrado redondeado" },
};

/**
 * The ten names of 0.12 and 0.13, still accepted: each reads as the theme that replaced it.
 * @example
 * ```ts
 * import { CALENDAR_THEME_ALIASES } from "@johnmorrisdotca/koyomi-calendars";
 *
 * console.log(CALENDAR_THEME_ALIASES["classic"]);
 * ```
 */
export const CALENDAR_THEME_ALIASES: Readonly<Record<string, CalendarTheme>> = {
  classic: "pins",
  outline: "line",
  spiral: "loops",
  bold: "heavy",
  tent: "flip",
  curl: "curl",
  pad: "stack",
  minimal: "thin",
  fold: "frame",
  tile: "badge",
};

/**
 * The year is never smaller than this share of the drawing's width (its font size).
 * @example
 * ```ts
 * import { CALENDAR_YEAR_MIN } from "@johnmorrisdotca/koyomi-calendars";
 *
 * console.log(CALENDAR_YEAR_MIN);
 * ```
 */
export const CALENDAR_YEAR_MIN = 0.07;
/**
 * The share of the drawing's width the year keeps clear of the bottom of its zone.
 * @example
 * ```ts
 * import { CALENDAR_YEAR_CLEAR } from "@johnmorrisdotca/koyomi-calendars";
 *
 * console.log(CALENDAR_YEAR_CLEAR);
 * ```
 */
export const CALENDAR_YEAR_CLEAR = 0.03;

/**
 * Reads a design's name, or an older name for one.
 *
 * @param name - A theme word, in any case, with spaces round it allowed.
 * @returns The design, or `null` when the word is not one of ours.
 * @example
 * ```ts
 * import { calendarThemeOf } from "@johnmorrisdotca/koyomi-calendars";
 *
 * console.log(calendarThemeOf(" Squircle "), calendarThemeOf("classic"), calendarThemeOf("nope"));
 * ```
 */
export function calendarThemeOf(name: string | null | undefined): CalendarTheme | null {
  const id = name?.trim().toLowerCase();
  if (!id) return null;
  if ((CALENDAR_THEMES as readonly string[]).includes(id)) return id as CalendarTheme;
  return Object.hasOwn(CALENDAR_THEME_ALIASES, id) ? CALENDAR_THEME_ALIASES[id]! : null;
}

function normalizeSearch(text: string): string {
  return text.normalize("NFKD").toLowerCase().replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
    .normalize("NFC").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function buildThemeSearch() {
  const wordsByTag = new Map(TAGS.map(({ id, en, ja, fr, es, reading, search }) => [
    id, [id, en, ja, fr, es, reading, ...Object.values(search).flat()],
  ]));
  return CALENDAR_THEMES.map((theme) => {
    const tags = CALENDAR_THEME_TAGS[theme];
    const aliases = Object.keys(CALENDAR_THEME_ALIASES).filter((alias) => CALENDAR_THEME_ALIASES[alias] === theme);
    const names = [theme, ...Object.values(CALENDAR_THEME_LABELS[theme]), ...aliases].map(normalizeSearch);
    const nameWords = names.flatMap((name) => name.split(" "));
    const tagWords = tags.flatMap((id) => wordsByTag.get(id)!).flatMap((text) => normalizeSearch(text).split(" "));
    return { theme, tags, names, nameWords, tagWords };
  });
}

const themeSearch = /* @__PURE__ */ buildThemeSearch();

/**
 * Finds designs by id, older name, localized label or tag. Exact names come first.
 * @param query - Words in English, Japanese, French or Spanish. An empty query lists all designs in gallery order.
 * @param options - One tag id or a list of ids, matching any of the listed tags alongside the text query.
 * @returns Matching theme ids, with gallery order used within each match rank.
 * @example
 * ```ts
 * import { findCalendarThemes } from "@johnmorrisdotca/koyomi-calendars/names";
 *
 * console.log(findCalendarThemes("desk calendars").includes("desk"));
 * console.log(findCalendarThemes("", { tag: "tear-off" }));
 * ```
 */
export function findCalendarThemes(query = "", options: { tag?: string | readonly string[] } = {}): CalendarTheme[] {
  const text = normalizeSearch(query);
  const terms = text ? text.split(" ") : [];
  const { tag } = options;
  const filter = typeof tag === "string" ? [tag] : (tag ?? []);
  const exact: CalendarTheme[] = [];
  const named: CalendarTheme[] = [];
  const tagged: CalendarTheme[] = [];
  for (const { theme, tags, names, nameWords, tagWords } of themeSearch) {
    if (filter.length > 0 && !filter.some((id) => tags.includes(id))) continue;
    const matchesName = (term: string) => nameWords.some((word) => word.startsWith(term));
    if (names.includes(text)) exact.push(theme);
    else if (terms.every(matchesName)) named.push(theme);
    else if (terms.every((term) => matchesName(term) || tagWords.some((word) => word.startsWith(term)))) tagged.push(theme);
  }
  return [...exact, ...named, ...tagged];
}
