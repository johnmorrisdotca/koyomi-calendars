// The names of the themes: a list of words, no drawing. Importing this pulls in none of the drawings.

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
