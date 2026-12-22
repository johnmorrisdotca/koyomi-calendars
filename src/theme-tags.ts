import type { CalendarTheme } from "./names.ts";

/**
 * A calendar design tag with four localized names, a hiragana reading and search words.
 * @example
 * ```ts
 * import { TAGS, type CalendarThemeTag } from "@johnmorrisdotca/koyomi-calendars/names";
 *
 * const tag: CalendarThemeTag | undefined = TAGS.find(({ id }) => id === "ring-bound");
 * console.log(tag?.en);
 * ```
 */
export interface CalendarThemeTag {
  readonly id: string;
  readonly en: string;
  readonly ja: string;
  readonly fr: string;
  readonly es: string;
  readonly reading: string;
  readonly parent?: string;
  readonly search: Readonly<Record<"en" | "ja" | "fr" | "es", readonly string[]>>;
}

const definitions = [
  { id: "desk", en: "Desk calendar", ja: "卓上カレンダー", reading: "たくじょうかれんだー", fr: "Calendrier de bureau", es: "Calendario de escritorio",
    search: { en: ["desk calendars", "desk pad", "tabletop calendar"], ja: ["机に置くカレンダー", "たくじょう", "takujo karenda", "takujou karendaa"], fr: ["calendriers de bureau", "chevalet"], es: ["calendarios de escritorio", "calendario de sobremesa"] } },
  { id: "wall", en: "Wall calendar", ja: "壁用カレンダー", reading: "かべようかれんだー", fr: "Calendrier mural", es: "Calendario de pared",
    search: { en: ["wall calendars"], ja: ["壁のカレンダー"], fr: ["calendriers muraux"], es: ["calendarios de pared"] } },
  { id: "hanging", en: "Hanging calendar", ja: "壁掛けカレンダー", reading: "かべかけかれんだー", fr: "Calendrier à suspendre", es: "Calendario para colgar", parent: "wall",
    search: { en: ["hanging calendars", "wall-hung"], ja: ["吊り下げ", "つりさげ", "kabekake"], fr: ["calendrier suspendu"], es: ["calendario colgante"] } },
  { id: "bound", en: "Bound pages", ja: "綴じたページ", reading: "とじたぺーじ", fr: "Pages reliées", es: "Páginas encuadernadas",
    search: { en: ["bound calendars", "binding", "bound page"], ja: ["綴じ具", "とじぐ"], fr: ["reliure", "calendrier relié"], es: ["encuadernación", "calendario encuadernado"] } },
  { id: "ring-bound", en: "Ring-bound calendar", ja: "リング綴じ", reading: "りんぐとじ", fr: "Calendrier à anneaux", es: "Calendario de anillas", parent: "bound",
    search: { en: ["ring binding", "spiral binding", "coils", "rings"], ja: ["リング式", "りんぐしき", "ringu toji"], fr: ["reliure à spirale", "anneaux"], es: ["encuadernación en espiral", "anillas"] } },
  { id: "pinned", en: "Pinned page", ja: "ピン留め", reading: "ぴんどめ", fr: "Page épinglée", es: "Página con chinchetas",
    search: { en: ["pinned pages", "pushpins"], ja: ["ピンで留める", "ぴんでとめる"], fr: ["punaises", "pages épinglées"], es: ["chinchetas", "páginas con chinchetas"] } },
  { id: "tear-off", en: "Tear-off calendar", ja: "日めくり", reading: "ひめくり", fr: "Calendrier à effeuiller", es: "Calendario de hojas arrancables",
    search: { en: ["tear-off calendars", "tearaway pages"], ja: ["日めくりカレンダー", "ひめくりかれんだー", "himekuri"], fr: ["éphéméride", "calendrier à détacher"], es: ["calendario de hojas desprendibles", "almanaque de taco"] } },
  { id: "rolled", en: "Rolled pages", ja: "丸まったページ", reading: "まるまったぺーじ", fr: "Pages enroulées", es: "Páginas enrolladas", parent: "tear-off",
    search: { en: ["page roll", "rolled page"], ja: ["巻いた紙", "まいたかみ"], fr: ["rouleau de pages"], es: ["rollo de páginas"] } },
  { id: "stacked", en: "Stacked pages", ja: "重なったページ", reading: "かさなったぺーじ", fr: "Pages empilées", es: "Páginas apiladas",
    search: { en: ["page stack", "stack of pages"], ja: ["紙の重なり", "かみのかさなり"], fr: ["pile de pages"], es: ["pila de páginas"] } },
  { id: "minimal", en: "Minimal design", ja: "シンプル", reading: "しんぷる", fr: "Style minimaliste", es: "Diseño minimalista",
    search: { en: ["simple design", "minimalist"], ja: ["飾りなし", "かざりなし"], fr: ["style épuré"], es: ["estilo sencillo"] } },
  { id: "outline", en: "Outline design", ja: "線画", reading: "せんが", fr: "Dessin au trait", es: "Dibujo de contorno",
    search: { en: ["line art", "outlined"], ja: ["輪郭線", "りんかくせん"], fr: ["contour marqué"], es: ["contorno marcado"] } },
  { id: "illustrated", en: "Illustrated design", ja: "イラスト風", reading: "いらすとふう", fr: "Style illustré", es: "Estilo ilustrado",
    search: { en: ["cartoon style", "comic style"], ja: ["マンガ風", "まんがふう"], fr: ["style BD"], es: ["estilo cómic"] } },
  { id: "tile", en: "Tile design", ja: "タイル型", reading: "たいるがた", fr: "Style tuile", es: "Estilo de mosaico",
    search: { en: ["tile icon", "tiles"], ja: ["タイル風", "たいるふう"], fr: ["icône en tuile"], es: ["icono de mosaico"] } },
  { id: "badge", en: "Badge design", ja: "バッジ風", reading: "ばっじふう", fr: "Style badge", es: "Estilo de insignia", parent: "tile",
    search: { en: ["badge icon", "badges"], ja: ["バッジ型", "ばっじがた"], fr: ["icône-badge"], es: ["icono de insignia"] } },
] as const satisfies readonly CalendarThemeTag[];

export type ThemeTagId = (typeof definitions)[number]["id"];

/**
 * The calendar design tag vocabulary, with names, readings, parent ids and search words.
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/koyomi-calendars/names";
 *
 * console.log(TAGS.find(({ id }) => id === "desk")?.fr);
 * ```
 */
export const TAGS: readonly CalendarThemeTag[] = definitions;

// Choose the most specific tags shown by each base drawing in src/themes/.
const themeKinds: Readonly<Record<CalendarTheme, readonly ThemeTagId[]>> = {
  pins: ["pinned"], // Pins through holes in the page.
  loops: ["outline", "ring-bound"], // Grey outline and three rings.
  shadow: ["ring-bound", "tile"], // Coils on a lavender tile.
  heavy: ["outline", "ring-bound"], // Heavy contour with four ring slots.
  cartoon: ["illustrated", "outline", "ring-bound"], // Glossy comic styling, black contour and white loops.
  flip: ["desk", "ring-bound", "stacked"], // Tent stand, coils and a fan of sheets.
  stack: ["stacked"], // A tilted page with a sheet underneath.
  line: ["minimal", "outline"], // Spare line drawing of the page.
  curl: ["bound", "outline"], // Two binding hooks on an outlined page.
  soft: ["ring-bound"], // Three amber rings.
  desk: ["desk", "ring-bound"], // Angled desk pad with coils.
  thin: ["minimal"], // Plain sheet and light lettering.
  frame: ["outline"], // Four coloured edges make the main contour.
  badge: ["badge"], // Small blue calendar page in a white badge tile.
  sun: ["tear-off"], // Perforated top strip above the sun disc.
  roll: ["hanging", "rolled"], // Wall tear-off pad with the upper sheets curled into a roll.
  plain: ["desk", "minimal", "tear-off"], // Plain tear-off pad on a kraft stand.
  squircle: ["bound", "tile"], // Two binding tabs on a rounded-square tile.
};

function expandedThemeTags(): Record<CalendarTheme, readonly string[]> {
  const parents = new Map(TAGS.map(({ id, parent }) => [id, parent]));
  const entries = Object.entries(themeKinds).map(([theme, tags]) => {
    const expanded = new Set<string>();
    for (const tag of tags) {
      for (let id: string | undefined = tag; id !== undefined && !expanded.has(id); id = parents.get(id)) {
        expanded.add(id);
      }
    }
    return [theme, [...expanded].sort()] as const;
  });
  return Object.fromEntries<readonly string[]>(entries) as Record<CalendarTheme, readonly string[]>;
}

/**
 * Each design's tag ids, in alphabetical order, including parent ids.
 * @example
 * ```ts
 * import { CALENDAR_THEME_TAGS } from "@johnmorrisdotca/koyomi-calendars/names";
 *
 * console.log(CALENDAR_THEME_TAGS.roll.includes("tear-off"));
 * ```
 */
export const CALENDAR_THEME_TAGS: Readonly<Record<CalendarTheme, readonly string[]>> = /* @__PURE__ */ expandedThemeTags();
