// The demo page: a stage where the page turns, the 18 designs, the code to copy, and the month pages. Every choice is kept in the address.
import { createAddressState } from "@johnmorrisdotca/kazoku-ui/address-state";
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import type { EmbedChangeDetail, EmbedPanelElement } from "@johnmorrisdotca/kazoku-ui/embed-panel/element";
import { CALENDAR_FLIP_LABELS, CALENDAR_FLIPS, flipCalendar, nextDay, previousDay } from "../src/animate.ts";
import type { CalendarFlip, FlipDate } from "../src/animate.ts";
import { utc } from "../src/date.ts";
import { CALENDAR_PRESETS, CALENDAR_THEME_LABELS, CALENDAR_THEMES, calendarIcon } from "../src/index.ts";
import type { CalendarIconOptions, CalendarTheme } from "../src/index.ts";
import { MONTH_DESIGN_LABELS, MONTH_DESIGNS, monthCalendar } from "../src/month.ts";
import { findCalendarThemes } from "../src/names.ts";
import { PRESET_NAMES, WORDS, type Lang } from "../scripts/words.ts";
import { presetSettings, TURN_BUTTONS, TURNS } from "./choices.ts";
import { embedCode, frameAddress, frameCode, iconDraw, iconQuery, type IconChoice } from "./embed-code.ts";

const lang: Lang = document.documentElement.lang === "ja" ? "ja" : "en";
const say = WORDS[lang];
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const two = (n: number) => String(n).padStart(2, "0");
const iso = (d: FlipDate) => `${String(d.year).padStart(4, "0")}-${two(d.month)}-${two(d.day)}`;
function parse(text: string | null): FlipDate | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text ?? "");
  if (!m) return null;
  const d = { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]) };
  const real = utc(d.year, d.month, d.day);
  return real.getUTCMonth() === d.month - 1 && real.getUTCDate() === d.day && d.year >= 1 ? d : null;
}
const today = (): FlipDate => {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
};

const address = createAddressState({ delay: 0, defaults: { theme: "squircle", flip: "tear-down", housing: "square", rings: "0", turn: "0", week: "sunday", notes: "1" } });
let shown: FlipDate = parse(address.get("date")) ?? today();
const scheme = (): "light" | "dark" => {
  const forced = document.documentElement.dataset.theme;
  return forced === "dark" || forced === "light" ? forced : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};
const theme = (): CalendarTheme => (CALENDAR_THEMES as readonly string[]).includes(address.get("theme") ?? "") ? (address.get("theme") as CalendarTheme) : "squircle";
const flip = (): CalendarFlip => ((CALENDAR_FLIPS as readonly string[]).includes(address.get("flip") ?? "") ? address.get("flip") : "tear-down") as CalendarFlip;
const look = () => ({ housing: address.get("housing") === "circle" ? ("circle" as const) : undefined, rings: address.get("rings") === "1" ? true : undefined, turn: TURNS.includes(Number(address.get("turn"))) && Number(address.get("turn")) !== 0 ? Number(address.get("turn")) : undefined });

function options(d: FlipDate, t: CalendarTheme, extra: Partial<CalendarIconOptions> = {}): CalendarIconOptions {
  const l = look();
  const out: CalendarIconOptions = { theme: t, ...d, locale: lang, scheme: scheme(), size: 220, ...extra };
  if (l.housing) out.housing = l.housing;
  if (l.rings) out.rings = true;
  if (l.turn) out.turn = l.turn;
  return out;
}

// ----- the choices -----
function seg(id: string, items: ReadonlyArray<readonly [string, string]>, key: string): void {
  const host = $(id);
  host.replaceChildren(...items.map(([value, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.value = value;
    button.textContent = label;
    button.addEventListener("click", () => address.set(key, value));
    return button;
  }));
}
seg("seg-flip", CALENDAR_FLIPS.map((f) => [f, CALENDAR_FLIP_LABELS[f][lang]] as const), "flip");
seg("seg-housing", [["square", say.square], ["circle", say.circle]], "housing");
seg("seg-rings", [["0", say.off], ["1", say.on]], "rings");
seg("seg-turn", TURN_BUTTONS, "turn");
seg("seg-week", [["sunday", say.sunday], ["monday", say.monday]], "week");
seg("seg-notes", [["0", say.off], ["1", say.on]], "notes");
const presetHost = $("seg-preset");
presetHost.replaceChildren(...Object.keys(CALENDAR_PRESETS).map((name) => {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.preset = name;
  button.textContent = PRESET_NAMES[name]![lang];
  button.addEventListener("click", () => address.setMany(presetSettings(name)));
  return button;
}));

function pressed(): void {
  const mark = (id: string, value: string) => $(id).querySelectorAll("button").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.value === value));
  });
  mark("seg-flip", flip());
  mark("seg-housing", address.get("housing") ?? "square");
  mark("seg-rings", address.get("rings") ?? "0");
  mark("seg-turn", String(address.get("turn") ?? "0"));
  mark("seg-week", address.get("week") ?? "sunday");
  mark("seg-notes", address.get("notes") ?? "1");
  const l = look();
  presetHost.querySelectorAll("button").forEach((b) => {
    const p = CALENDAR_PRESETS[b.dataset.preset as keyof typeof CALENDAR_PRESETS] as { housing?: string; rings?: boolean; turn?: number };
    b.setAttribute("aria-pressed", String((p.housing ?? "square") === (l.housing ?? "square") && (p.rings ?? false) === (l.rings ?? false) && (p.turn ?? 0) === (l.turn ?? 0)));
  });
}

// ----- the stage -----
const stage = $("stage");
const dateField = $<HTMLInputElement>("date");
const previous = $<HTMLButtonElement>("prev");
const next = $<HTMLButtonElement>("next");
const firstDate = "0001-01-01";
const lastDate = "9999-12-31";
dateField.min = firstDate;
dateField.max = lastDate;
function syncDateControls(): void {
  const date = iso(shown);
  dateField.value = date;
  previous.disabled = date === firstDate;
  next.disabled = date === lastDate;
}
function drawStage(): void {
  // A turn from a day to itself ends a turn that is still running, which would otherwise put the old look back.
  void flipCalendar(stage, { render: (d) => calendarIcon(options(d, theme())), from: shown, to: shown });
  stage.dataset.shown = iso(shown);
  syncDateControls();
}
function turnTo(to: FlipDate): void {
  const from = shown;
  shown = to;
  address.set("date", iso(to) === iso(today()) ? null : iso(to));
  syncDateControls();
  const t = theme();
  void flipCalendar(stage, { render: (d) => calendarIcon(options(d, t)), from, to, animation: flip(), motion: "auto" })
    .then(() => { stage.dataset.shown = iso(shown); });
  drawCodes();
  drawGallery();
  drawMonths();
}
previous.addEventListener("click", () => turnTo(previousDay(shown)));
next.addEventListener("click", () => turnTo(nextDay(shown)));
dateField.addEventListener("change", () => {
  const d = parse(dateField.value);
  if (d) turnTo(d);
});

const views = document.querySelectorAll<HTMLButtonElement>(".calendar-views button");
function showView(id: string): void {
  for (const button of views) {
    const target = button.getAttribute("aria-controls")!;
    button.setAttribute("aria-pressed", String(target === id));
    $(target).hidden = target !== id;
  }
}
for (const button of views) {
  button.addEventListener("click", () => {
    const target = button.getAttribute("aria-controls")!;
    showView(target);
    address.set("view", target);
  });
}
function followView(): void {
  const target = document.getElementById(location.hash.slice(1))?.closest("#day-view, #month-view, #size-view");
  const view = address.get("view");
  const initial = address.has("week") || address.has("notes") ? "month-view" : "day-view";
  showView(target?.id ?? (view === "size-view" || view === "month-view" || view === "day-view" ? view : initial));
}
window.addEventListener("hashchange", followView);
followView();
if (!location.hash && (address.get("embed") || address.get("size"))) $("tab-use").click();

// ----- the gallery: designs in light and dark -----
const gallerySearch = $<HTMLInputElement>("gallery-search");
gallerySearch.addEventListener("input", drawGallery);
function drawGallery(): void {
  const host = $("gallery");
  const active = theme();
  const themes = findCalendarThemes(gallerySearch.value);
  $("gallery-status").textContent = themes.length === 0 ? say.galleryEmpty : "";
  host.replaceChildren(...themes.map((t) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "fam-chip tile";
    button.dataset.theme = t;
    button.setAttribute("aria-pressed", String(t === active));
    const half = (s: "light" | "dark") => `<span class="half ${s}">${calendarIcon(options(shown, t, { scheme: s, size: 80 }))}</span>`;
    button.innerHTML = `<span class="pair">${half("light")}${half("dark")}</span><span class="name">${CALENDAR_THEME_LABELS[t][lang]}</span>`;
    button.addEventListener("click", () => address.set("theme", t));
    return button;
  }));
}

// ----- the code to copy: the family's panel, filled with the call that draws the stage -----
const root = lang === "ja" ? "../" : "";
const panel = $<EmbedPanelElement>("embed-panel");
const choice = (size: number): IconChoice => {
  const l = look();
  return { theme: theme(), ...shown, scheme: scheme(), size, ...(lang === "ja" ? { locale: "ja" as const } : {}), ...(l.housing ? { housing: l.housing } : {}), ...(l.rings ? { rings: true } : {}), ...(l.turn ? { turn: l.turn } : {}) };
};
function turnCode(size: number): string {
  const c = choice(size);
  const extra = [`scheme: "${c.scheme}"`, `size: ${c.size}`, c.locale ? 'locale: "ja"' : "", c.housing ? 'housing: "circle"' : "", c.rings ? "rings: true" : "", c.turn ? `turn: ${c.turn}` : ""].filter(Boolean);
  const last = iso(shown) === lastDate;
  const step = last ? "previousDay" : "nextDay";
  const to = last ? previousDay(shown) : nextDay(shown);
  return `import { flipCalendar, ${step} } from "@johnmorrisdotca/koyomi-calendars/animate";\nimport { calendarIcon } from "@johnmorrisdotca/koyomi-calendars/themes/${c.theme}";\n\nconst from = { year: ${c.year}, month: ${c.month}, day: ${c.day} };\nawait flipCalendar(element, {\n  render: (d) => calendarIcon({ ...d, ${extra.join(", ")} }),\n  from,\n  to: ${step}(from), // ${iso(to)}\n  animation: "${flip()}",\n});`;
}
panel.kinds = ["module", "turn", "html", "react", "vue", "angular", "svelte", "iframe"];
panel.labels = { module: say.drawCode, turn: say.turnCode };
panel.docsHref = lang === "ja" ? "../docs/ja/index.html" : "docs/index.html";
panel.generate = ({ kind, size, preview }) => {
  if (kind === "turn") return turnCode(size);
  if (kind === "iframe") return frameCode(iconQuery(choice(size), true), say.title, size, preview, root);
  return embedCode(kind, iconDraw(choice(size), true)) ?? "";
};
panel.preview = ({ kind, size }) => {
  if (kind === "iframe") return undefined;
  const box = document.createElement("div");
  box.style.cssText = `width: ${size}px; line-height: 0`;
  box.innerHTML = calendarIcon(options(shown, theme(), { size }));
  box.querySelector("svg")?.setAttribute("style", "display: block; width: 100%; height: auto");
  return box;
};
panel.credits = say.credit;
const keptKind = address.get("embed") ?? "";
panel.kind = panel.kinds.includes(keptKind) ? keptKind : "module";
if (Number(address.get("size")) > 0) panel.size = Number(address.get("size"));
panel.addEventListener("kazoku-embedchange", (event) => {
  const { kind, size, reason } = (event as CustomEvent<EmbedChangeDetail>).detail;
  if (reason === "init") return;
  address.set("embed", kind === "module" ? null : kind);
  address.set("size", size === 96 ? null : String(size));
});
function drawCodes(): void {
  panel.openHref = frameAddress(root, iconQuery(choice(panel.size), true));
  panel.update();
}

// ----- the month pages -----
function drawMonths(): void {
  const monday = address.get("week") === "monday";
  const withNotes = address.get("notes") !== "0";
  const notes: Record<string, string> = {};
  if (withNotes) for (const [day, text] of Object.entries(say.sampleNotes)) notes[`${two(shown.month)}-${day}`] = text;
  $("months").replaceChildren(...MONTH_DESIGNS.map((design) => {
    const figure = document.createElement("figure");
    figure.dataset.design = design;
    figure.innerHTML = `${monthCalendar({ year: shown.year, month: shown.month, design, weekStart: monday ? "monday" : "sunday", locale: lang, scheme: scheme(), size: 360, notes })}<figcaption>${MONTH_DESIGN_LABELS[design][lang]}</figcaption>`;
    return figure;
  }));
}

// ----- keep everything in step -----
function everything(): void {
  pressed();
  drawGallery();
  drawCodes();
  drawMonths();
}
address.subscribe(({ key }) => {
  if (key === "theme" || key === "housing" || key === "rings" || key === "turn") {
    drawStage();
  }
  if (key === "date") {
    const d = parse(address.get("date"));
    if (d && iso(d) !== iso(shown)) { shown = d; drawStage(); }
  }
  everything();
});
new MutationObserver(() => { drawStage(); everything(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { drawStage(); everything(); });
drawStage();
everything();
