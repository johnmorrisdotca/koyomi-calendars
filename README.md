<p align="center"><a href="https://johnmorrisdotca.github.io/koyomi-calendars/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/koyomi-calendars/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/koyomi-calendars/main/docs/images/thumbnail.png" alt="Koyomi Calendars: five designs of a calendar-page icon for 17 July 2026 in a row, the squircle design largest in the middle." width="1200"></picture></a></p>

<p align="center"><img src="docs/images/hero.png" alt="The squircle calendar icon on a flat tile, on a disc, with rings, tilted, and on a disc with rings, in light and dark" width="720"></p>

# Koyomi Calendars <sub>暦</sub>

**Calendar pages as SVG.** One day as an icon, in 18 original designs, light and dark. A whole month as a poster, a memo board, a wall page or a desk pad. And the page turning, from one day to the next and back.

**SVG で描くカレンダーのページです。** 1日分を、18種類の独自デザインのアイコンにします。ライトとダークがあります。1か月分は、ポスター、メモボード、壁掛け、卓上パッドとして描けます。ある日から次の日へ、また前の日へ、ページをめくることもできます。

<p align="center">
  <a href="https://github.com/johnmorrisdotca/koyomi-calendars/actions/workflows/pages.yml"><img alt="Pages" src="https://github.com/johnmorrisdotca/koyomi-calendars/actions/workflows/pages.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/koyomi-calendars"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/koyomi-calendars"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a">
</p>

## In 30 seconds / 30秒で始める

```sh
npm install @johnmorrisdotca/koyomi-calendars
```

```js
import { calendarIcon } from "@johnmorrisdotca/koyomi-calendars";

const svg = calendarIcon({ theme: "squircle", month: 11, day: 2, year: 2026, scheme: "dark", housing: "circle", rings: true });
console.log(svg.startsWith("<svg")); // true
```

**[Open the demo](https://johnmorrisdotca.github.io/koyomi-calendars/)** ([日本語のデモ](https://johnmorrisdotca.github.io/koyomi-calendars/ja/)): pick a design, a housing, rings and a turn, turn the page back and forward, and copy the code. The [builder](https://johnmorrisdotca.github.io/koyomi-calendars/builder.html) does the same for a whole setup, in a page of its own. Both have the family's "Put it in your page" panel: the code for a page, one design alone, a file on a server, plain HTML, React, Vue, Angular, Svelte and an iframe, the picture beside it, Copy, the embed page and the docs.

**[デモを開く](https://johnmorrisdotca.github.io/koyomi-calendars/ja/)**：デザイン、枠、リング、傾きを選び、ページを前後にめくり、コードをコピーできます。[ビルダー](https://johnmorrisdotca.github.io/koyomi-calendars/builder.html)では、専用のページで設定全体を同じように組み立てられます。どちらにもファミリー共通の「Put it in your page」パネルがあります。Web ページ用、デザイン1つだけ用、サーバー上のファイル用、素の HTML、React、Vue、Angular、Svelte、iframe 用のコードがあり、横に画像とコピーボタン、埋め込みページとドキュメントへのリンクもそろっています。

## Who it is for / こんな人向け

- An app, a site or a dashboard that wants a date as a picture: a today icon, a calendar tile, a month on a page, an event's day.
  <br>日付を絵で表したいアプリ、サイト、ダッシュボード：今日のアイコン、カレンダーのタイル、1か月のページ、予定の日。
- A server that has to draw a calendar page for an email, a share card or a PDF, with no browser and no image library.
  <br>メール、共有カード、PDF のために、ブラウザも画像ライブラリも使わずにカレンダーのページを描くサーバー。
- A page in Japanese, with the holidays, the old calendar and the six-day cycle on a tear-off page, computed and never looked up.
  <br>祝日、旧暦、六曜を、表を参照せずに計算して、日めくりに載せる日本語のページ。
- A product that wants the small icon to stay small: each design is its own import.
  <br>アイコンの読み込みを小さく抑えたい製品：デザインは1つずつ単独で読み込めます。

## Features / 機能

- **18 designs, light and dark.** Every one is our own drawing: shapes, gradients and a stroke-drawn digit set. No image, no font file, no logo, no company's name.
  <br>**18種類のデザイン、ライトとダーク。** すべて独自の絵で、図形、グラデーション、線で描いた数字でできています。画像、フォントファイル、ロゴ、会社名は使っていません。
- **Small imports.** `themes/pins` and `themes/squircle` are about 10 kB each minified (4 to 5 kB gzipped). A tear-off design such as `themes/sun` is about 25 kB minified, including the Japanese calendar functions. The main import contains all 18 designs and is about 50 kB minified.
  <br>**小さな読み込み。** `themes/pins` と `themes/squircle` は、それぞれミニファイ後で約 10 kB（gzip で 4〜5 kB）です。`themes/sun` のような日めくりのデザインは、日本の暦の関数を含めてミニファイ後で約 25 kB です。メインの読み込み先は18種類すべてを含み、ミニファイ後で約 50 kB です。
- **Housing, rings and a turn.** Set the icon on a disc, bind it with spiral rings, stand it a little askew like older macOS icons, or take a named preset: `flat`, `disc`, `ringed`, `tilted`, `disc-ringed`.
  <br>**枠、リング、傾き。** アイコンを円盤に載せる、スパイラルリングで綴じる、昔の macOS のアイコンのように少し傾ける、または名前付きのプリセット（`flat`、`disc`、`ringed`、`tilted`、`disc-ringed`）を使います。
- **Any language.** Month and weekday words come from `Intl`; Japanese, with the Japanese holidays, the old calendar and the six-day cycle, is computed, never looked up.
  <br>**どの言語にも対応。** 月と曜日の言葉は `Intl` から取ります。日本語では、祝日、旧暦、六曜を、表を参照せずに計算します。
- **Whole months.** `monthCalendar` draws four month designs for any month and year, with leap years, a Sunday or Monday week start, notes on days that are yours to give, and no holiday data of its own. A separate import (`/month`, about 11 kB).
  <br>**月間カレンダー。** `monthCalendar` は、どの年月でも4種類の月のデザインを描きます。うるう年、日曜または月曜始まり、自分で指定する日ごとのメモに対応し、祝日のデータは持っていません。単独で読み込みます（`/month`、約 11 kB）。
- **The page turns.** `flipCalendar` tears the page down, flies it up and away, rips it off a corner or flips it down, forwards or backwards, with `prefers-reduced-motion` respected. A separate import (`/animate`, about 3 kB), with no dependency.
  <br>**ページがめくれます。** `flipCalendar` は、ページを下へちぎる、上へ飛ばす、角から破る、下へめくる動きを、前にも後ろにも行います。`prefers-reduced-motion` に従います。単独で読み込み（`/animate`、約 3 kB）、依存パッケージはありません。
- **No dependency**, no side effect (`"sideEffects": false`), typed, ESM. Node 22 or later, or any current browser.
  <br>**依存パッケージなし**、副作用なし（`"sideEffects": false`）、型定義付き、ESM です。Node 22 以降か、現在のブラウザで使えます。

![The 18 designs in light](docs/images/designs-light.png)

## Install / インストール

```sh
npm install @johnmorrisdotca/koyomi-calendars
```

```sh
pnpm add @johnmorrisdotca/koyomi-calendars
```

Node 22 or later, or any current browser. Everything is an ES module with its types; there is nothing to configure.

Node 22 以降か、現在のブラウザで使えます。すべて型定義の付いた ES モジュールで、設定は必要ありません。

## Use it in your project / プロジェクトで使う

In a bundler, a framework or a Node program, import what you use:

バンドラー、フレームワーク、Node のプログラムでは、使うものを読み込みます。

```js
import { calendarIcon, CALENDAR_THEMES } from "@johnmorrisdotca/koyomi-calendars";

console.log(CALENDAR_THEMES.length); // 18
const svg = calendarIcon({ theme: "pins", month: 7, day: 17, year: 2026, size: 120 });
console.log(svg.includes('viewBox="20 15 273 280"')); // true
```

In TypeScript, the options are typed:

TypeScript では、オプションに型が付きます。

```ts
import { calendarIcon, type CalendarIconOptions } from "@johnmorrisdotca/koyomi-calendars";

const options: CalendarIconOptions = { theme: "squircle", month: 11, day: 2, year: 2026, scheme: "light" };
const svg: string = calendarIcon(options);
```

The result is an SVG string with a `title` and an `aria-label`. Put it in the page with `innerHTML`, write it to a file, or send it from a server. The library never reads the clock: you say the date.

結果は `title` と `aria-label` を持つ SVG の文字列です。`innerHTML` でページに入れたり、ファイルに書いたり、サーバーから送ったりできます。ライブラリは時計を読みません。日付は呼び出す側が指定します。

## Use it anywhere / どこでも使う

On a page with no bundler, import from a CDN that serves the package's ES modules, or from your own copy of `dist`:

バンドラーを使わないページでは、パッケージの ES モジュールを配信する CDN か、`dist` の自分のコピーから読み込みます。

```html
<div id="today"></div>
<script type="module">
  import { calendarIcon } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/koyomi-calendars/dist/themes/squircle.js";
  const now = new Date();
  document.querySelector("#today").innerHTML = calendarIcon({ month: now.getMonth() + 1, day: now.getDate(), year: now.getFullYear() });
</script>
```

On a server, in a build script or in a worker, call the same functions and write the string where you need it:

サーバー、ビルドスクリプト、ワーカーでは、同じ関数を呼び、必要な場所に文字列を書き出します。

```js
import { calendarIcon } from "@johnmorrisdotca/koyomi-calendars";
import { monthCalendar } from "@johnmorrisdotca/koyomi-calendars/month";

const files = { "today.svg": calendarIcon({ month: 11, day: 2 }), "month.svg": monthCalendar({ year: 2026, month: 11 }) };
console.log(Object.keys(files).join(" ")); // today.svg month.svg
```

## Examples / 例

A whole month with notes, an icon in Japanese and the same icon one design alone:

メモ付きの1か月、日本語のアイコン、そして同じアイコンをデザイン1つだけで使う例です。

```js
import { monthCalendar } from "@johnmorrisdotca/koyomi-calendars/month";

const svg = monthCalendar({ year: 2026, month: 11, design: "poster", weekStart: "monday", notes: { "11-07": "Dentist 14:00" } });
console.log(svg.includes("Dentist")); // true
```

```js
import { calendarIcon } from "@johnmorrisdotca/koyomi-calendars/themes/sun";

const page = calendarIcon({ month: 11, day: 3, year: 2026, locale: "ja", japanese: true });
console.log(page.includes('data-part="side"')); // true
```

## The 18 designs / 18種類のデザイン

`pins`, `loops`, `shadow`, `heavy`, `cartoon`, `flip`, `stack`, `line`, `curl`, `soft`, `desk`, `thin`, `frame`, `badge`, `sun`, `roll`, `plain` and `squircle`. Every design has a light and a dark version (`scheme: "light"` or `"dark"`). The ten names of the first release (`classic`, `outline` and so on) still work: each reads as the design that replaced it. The list with what each one looks like is in [Icons and designs](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/icons-and-designs.md).

`pins`、`loops`、`shadow`、`heavy`、`cartoon`、`flip`、`stack`、`line`、`curl`、`soft`、`desk`、`thin`、`frame`、`badge`、`sun`、`roll`、`plain`、`squircle` の18種類です。どのデザインにもライトとダークがあります（`scheme: "light"` か `"dark"`）。最初のリリースの10個の名前（`classic`、`outline` など）も使え、それぞれ後継のデザインとして扱われます。それぞれの見た目の一覧は[アイコンとデザイン](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/ja/icons-and-designs.md)にあります。

```js
import { CALENDAR_THEME_LABELS, calendarThemeOf } from "@johnmorrisdotca/koyomi-calendars";

console.log(CALENDAR_THEME_LABELS.sun.en); // Sun disc
console.log(CALENDAR_THEME_LABELS.sun.fr, CALENDAR_THEME_LABELS.sun.es); // Disque solaire Disco solar
console.log(calendarThemeOf("classic")); // pins
```

![The 18 designs in dark](docs/images/designs-dark.png)

## Find designs by style / スタイルでデザインを探す

Use `findCalendarThemes` from `/names` to find designs by name or kind, such as desk calendars, bound pages or tear-off calendars. Search reads English, Japanese, French and Spanish. The gallery uses the same search.

`/names` の `findCalendarThemes` を使うと、卓上カレンダー、綴じたページ、日めくりなどの名前や種類でデザインを探せます。検索は英語、日本語、フランス語、スペイン語に対応しています。ギャラリーも同じ検索を使います。

```js
import { CALENDAR_THEME_TAGS, TAGS, findCalendarThemes } from "@johnmorrisdotca/koyomi-calendars/names";

console.log(findCalendarThemes("desk calendars").includes("desk")); // true
console.log(findCalendarThemes("", { tag: "tear-off" }).join(" ")); // sun roll plain
console.log(CALENDAR_THEME_TAGS.roll.includes("wall")); // true
console.log(TAGS.find(({ id }) => id === "desk")?.en); // Desk calendar
```

`CALENDAR_THEME_TAGS` gives each design's tag ids, including parents. `TAGS` has the labels, readings and search words for each `CalendarThemeTag`. Pass an array of tag ids to match any of them alongside the search words.

`CALENDAR_THEME_TAGS` は、上位の分類も含む、各デザインのタグ ID です。`TAGS` には、それぞれの `CalendarThemeTag` のラベル、読み、検索語があります。タグ ID の配列を渡すと、検索語と合わせて、どれかに一致するものを探します。

## Housing, rings and turn / 枠・リング・傾き

Three options change the whole icon and leave a design's drawing alone; with none of them set, the output is the same bytes as without them.

3つのオプションは、デザインの絵には手を加えず、アイコン全体を変えます。どれも指定しなければ、出力はオプションがない場合とバイト単位で同じです。

- `housing: "circle"` sets the icon on a coloured disc; `housingColour` takes any CSS colour. The default is `"square"`: the icon alone.
  <br>`housing: "circle"` は、アイコンを色付きの円盤に載せます。`housingColour` には CSS の色を何でも指定できます。初期値は `"square"`（アイコンだけ）です。
- `rings: true` draws spiral rings across the top of the page, on the designs that have no binding of their own: `badge`, `frame`, `sun`, `roll`, `plain` and `squircle`. A number (0 to 24) sets how many. The other designs ignore it.
  <br>`rings: true` は、もともと綴じ具がないデザイン（`badge`、`frame`、`sun`、`roll`、`plain`、`squircle`）で、ページの上にスパイラルリングを描きます。数（0から24）で本数を決めます。ほかのデザインでは無視されます。
- `turn` turns the whole icon a little, in degrees (-45 to 45; negative is to the left), as older macOS icons stood.
  <br>`turn` は、昔の macOS のアイコンのように、アイコン全体を少し傾けます。単位は度です（-45から45。負の値は左向き）。

```js
import { calendarIcon } from "@johnmorrisdotca/koyomi-calendars";

const round = calendarIcon({ theme: "badge", month: 3, day: 9, housing: "circle", rings: true, turn: -8 });
console.log(round.includes("<circle")); // true
console.log(round.includes("rotate(-8")); // true
```

![Five looks of the badge, in light and dark](docs/images/looks.png)

## Presets / プリセット

A preset is a name for a set of those options: `flat`, `disc`, `ringed`, `tilted` and `disc-ringed`. An option you give yourself wins over the preset.

プリセットは、これらのオプションの組に付けた名前で、`flat`、`disc`、`ringed`、`tilted`、`disc-ringed` があります。自分で指定したオプションは、プリセットより優先されます。

```js
import { calendarIcon, CALENDAR_PRESETS } from "@johnmorrisdotca/koyomi-calendars";

console.log(Object.keys(CALENDAR_PRESETS).join(" ")); // flat disc ringed tilted disc-ringed
const svg = calendarIcon({ theme: "squircle", month: 1, day: 1, preset: "disc-ringed", turn: 0 });
console.log(svg.includes("rotate")); // false
```

## One design alone / デザイン1つだけを使う

Each design is also its own import, which carries none of the others:

各デザインは単独でも読み込めます。ほかのデザインは含まれません。

```js
import { calendarIcon } from "@johnmorrisdotca/koyomi-calendars/themes/squircle";

const svg = calendarIcon({ month: 11, day: 2 });
console.log(svg.startsWith("<svg")); // true
```

`pnpm check` holds the size of each import to a budget: see [Sizes and bundles](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/sizes-and-bundles.md).

`pnpm check` は、各読み込み先の大きさを上限内に保ちます。[大きさとバンドル](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/ja/sizes-and-bundles.md)をご覧ください。

## A whole month / 月間カレンダー

`monthCalendar` draws a month as a poster, a memo board, a wall page or a desk pad, for any month and year. It is a separate import (`/month`).

`monthCalendar` は、どの年月でも、1か月をポスター、メモボード、壁掛け、卓上パッドとして描きます。単独で読み込みます（`/month`）。

```js
import { daysInMonth, monthCalendar, monthGrid, MONTH_DESIGNS } from "@johnmorrisdotca/koyomi-calendars/month";

console.log(MONTH_DESIGNS.join(" ")); // poster board wall desk
console.log(daysInMonth(2024, 2)); // 29
console.log(monthGrid(2026, 2, "monday").weeks.length); // 5
const svg = monthCalendar({ year: 2026, month: 11, design: "wall", notes: { "11-23": "Day off" } });
console.log(svg.includes("Day off")); // true
```

![Four month pages](docs/images/months.png)

See [Month pages](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/month-pages.md).

[月間カレンダー](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/ja/month-pages.md)をご覧ください。

## The page turning / ページをめくる

`flipCalendar` turns the icon in an element from one date to the next or back, in four ways. It needs a browser.

`flipCalendar` は、要素の中のアイコンを、ある日から次の日へ、または前の日へ、4種類の方法でめくります。ブラウザが必要です。

```js no-run
import { flipCalendar, nextDay } from "@johnmorrisdotca/koyomi-calendars/animate";
import { calendarIcon } from "@johnmorrisdotca/koyomi-calendars/themes/squircle";

const from = { year: 2026, month: 12, day: 31 };
await flipCalendar(element, { render: (d) => calendarIcon({ ...d }), from, to: nextDay(from), animation: "tear-down" });
```

![The page torn down, forwards and backwards](docs/images/turn-tear-down.png)

The four ways are `tear-down`, `fly-up`, `rip-corner` and `flip-down`; the [docs](docs/animate.md) and [Turning the page](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/turning-the-page.md) show each. The date helpers work anywhere:

4種類は `tear-down`、`fly-up`、`rip-corner`、`flip-down` です。それぞれは[ドキュメント](docs/animate.ja.md)と[ページをめくる](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/ja/turning-the-page.md)で見られます。日付の補助関数はどこでも使えます。

```js
import { addDays, compareDays, nextDay } from "@johnmorrisdotca/koyomi-calendars/animate";

console.log(JSON.stringify(nextDay({ year: 2026, month: 12, day: 31 }))); // {"year":2027,"month":1,"day":1}
console.log(JSON.stringify(addDays({ year: 2026, month: 1, day: 31 }, 30))); // {"year":2026,"month":3,"day":2}
console.log(compareDays({ year: 2026, month: 1, day: 1 }, { year: 2026, month: 1, day: 2 })); // 1
```

## The Japanese calendar / 日本の暦

The main import and `/japanese` compute Japanese public holidays (2000 to 2099), the old calendar (1900 to 2100) and the six-day cycle. An uncertain date gives `null`. With `japanese: true`, `sun` and `roll` can show all three in the side columns of a single-date page. `plain` shows the holiday below the weekday.

メインの読み込み先と `/japanese` は、日本の祝日（2000年から2099年）、旧暦（1900年から2100年）、六曜を計算します。確定できない日付には `null` を返します。`japanese: true` を指定すると、`sun` と `roll` は、1日分のページの横の列に、この3つすべてを表示できます。`plain` は曜日の下に祝日を表示します。

```js
import { japaneseHoliday, oldCalendarDate, rokuyoOf } from "@johnmorrisdotca/koyomi-calendars/japanese";

console.log(japaneseHoliday(2026, 11, 3)?.en); // Culture Day
console.log(JSON.stringify(oldCalendarDate(2026, 11, 2))); // {"month":9,"day":23,"leap":false}
console.log(rokuyoOf(2026, 11, 2)?.reading); // Senshō
```

![The tear-off designs in Japanese](docs/images/japanese-pages.png)

The functions are also `japaneseHolidaysOf`, `JAPANESE_HOLIDAY_YEARS`, `OLD_CALENDAR_YEARS` and `ROKUYO`. See [The Japanese calendar](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/japanese-calendar.md).

ほかに `japaneseHolidaysOf`、`JAPANESE_HOLIDAY_YEARS`、`OLD_CALENDAR_YEARS`、`ROKUYO` もあります。[日本の暦](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/ja/japanese-calendar.md)をご覧ください。

## Languages / 言語

`locale` is `en` or any locale `Intl` accepts, for the icons and the months. The package ships no list of month or weekday names.

`locale` には、`en` か `Intl` が受け付ける任意のロケールを指定します。アイコンにも月間カレンダーにも使えます。パッケージは、月や曜日の名前の一覧を持っていません。

```js
import { calendarIcon } from "@johnmorrisdotca/koyomi-calendars";

const fr = calendarIcon({ theme: "pins", month: 11, day: 2, year: 2026, locale: "fr" });
console.log(fr.includes("lundi")); // true
```

## Frameworks / フレームワーク

The package returns text, so it needs no wrapper. In React:

パッケージは文字列を返すので、ラッパーは必要ありません。React の場合は次のとおりです。

```tsx
import { calendarIcon, type CalendarTheme } from "@johnmorrisdotca/koyomi-calendars";

export function DayIcon({ date, theme = "squircle" }: { date: Date; theme?: CalendarTheme }) {
  const svg = calendarIcon({ theme, month: date.getMonth() + 1, day: date.getDate(), year: date.getFullYear() });
  return <span role="img" aria-label={date.toDateString()} dangerouslySetInnerHTML={{ __html: svg }} />;
}
```

In Vue:

Vue の場合は次のとおりです。

```vue
<script setup>
import { monthCalendar } from "@johnmorrisdotca/koyomi-calendars/month";
const props = defineProps({ year: Number, month: Number });
</script>
<template><div v-html="monthCalendar({ year: props.year, month: props.month })" /></template>
```

Svelte, Angular, a server and a static site are in [Frameworks and servers](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/frameworks.md).

Svelte、Angular、サーバー、静的サイトは[フレームワークとサーバー](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/ja/frameworks.md)にあります。

In a page of any kind, with no script of your own, an iframe of the [embed page](https://johnmorrisdotca.github.io/koyomi-calendars/embed.html) draws what its address says:

どんなページでも、自分のスクリプトを書かずに、[埋め込みページ](https://johnmorrisdotca.github.io/koyomi-calendars/embed.html)の iframe を置けば、アドレスで指定した内容を描きます。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Koyomi Calendars in an iframe</title>
  </head>
  <body>
    <iframe
      src="https://johnmorrisdotca.github.io/koyomi-calendars/embed.html?theme=squircle&date=2026-11-03&scheme=light&preset=disc-ringed"
      title="A calendar page for 3 November 2026"
      width="240"
      height="240"
      loading="lazy"
      style="border: 0"
    ></iframe>
  </body>
</html>
```

The address takes the day, the design, the scheme, a look and a language; the [iframe guide](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/embed-in-an-iframe.md) lists them all. Vite, webpack, a CDN and TypeScript have their own guides, linked below.

アドレスには、日付、デザイン、配色、見た目、言語を指定できます。すべては [iframe のガイド](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/ja/embed-in-an-iframe.md)にあります。Vite、webpack、CDN、TypeScript にはそれぞれのガイドがあり、下にリンクがあります。

## Theming / 見た目の変更

`scheme` is `"light"` or `"dark"`; you choose it, for instance from `prefers-color-scheme`, because the library reads nothing. `housingColour` sets a disc's colour, `size` the width, and the page decides where it goes. For a file, make both and let the page choose:

`scheme` は `"light"` か `"dark"` です。ライブラリは何も読み取らないので、たとえば `prefers-color-scheme` を見て、利用する側で選びます。`housingColour` は円盤の色、`size` は幅を指定し、置く場所はページが決めます。ファイルの場合は両方を作り、ページに選ばせます。

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="today-dark.svg">
  <img src="today-light.svg" alt="Monday 2 November 2026">
</picture>
```

See [Accessibility and theming](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/accessibility-and-theming.md).

[アクセシビリティと見た目](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/ja/accessibility-and-theming.md)をご覧ください。

```js
import { calendarIcon } from "@johnmorrisdotca/koyomi-calendars";

const svg = calendarIcon({ month: 11, day: 2, scheme: "dark", housing: "circle", housingColour: "#335577", size: 160 });
console.log(svg.includes("#335577")); // true
```

## Accessibility / アクセシビリティ

Every icon and month page is an SVG with `role="img"`, a `title` and an `aria-label` naming the date in its own language. `flipCalendar` respects `prefers-reduced-motion`. Nothing else moves. See the [accessibility guide](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/accessibility-and-theming.md).

アイコンと月間カレンダーはすべて、`role="img"`、`title`、そして日付をその言語で表す `aria-label` を持つ SVG です。`flipCalendar` は `prefers-reduced-motion` に従います。ほかに動くものはありません。[アクセシビリティのガイド](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/ja/accessibility-and-theming.md)をご覧ください。

```js
import { calendarIcon } from "@johnmorrisdotca/koyomi-calendars";

const svg = calendarIcon({ month: 11, day: 2, year: 2026 });
console.log(svg.includes('role="img"'), svg.includes("<title>Monday Nov 2 2026</title>")); // true true
```

## Limits / 制限

- **Dates are not validated against their month.** `calendarIcon` checks that the day is 1 to 31, not that the month has it; `daysInMonth` knows.
  <br>**日がその月にあるかは確認しません。** `calendarIcon` は日が1から31の範囲かを確認するだけです。その月にある日かどうかは `daysInMonth` で分かります。
- **Japanese holidays 2000 to 2099, old calendar 1900 to 2100.** Outside those years the answer is `null`.
  <br>**日本の祝日は2000年から2099年、旧暦は1900年から2100年です。** 範囲外の年は `null` を返します。
- **No holiday of any other country.** A month page takes its notes from you.
  <br>**ほかの国の祝日はありません。** 月間カレンダーのメモは、利用する側で渡します。
- **Equinox days are a prediction** for far years: the observatory announces each year's in February of the year before.
  <br>**遠い先の年の春分と秋分の日は予測です。** 各年の正式な日付は、国立天文台が前年の2月に公表します。
- **`flipCalendar` needs a browser** (the Web Animations API) and an element.
  <br>**`flipCalendar` にはブラウザ**（Web Animations API）と要素が必要です。
- **An unknown locale falls back to English** rather than failing.
  <br>**分からないロケールは英語になります。** エラーにはなりません。

For the first limit, the icon is drawn, and `daysInMonth` is how to know:

1つ目の制限では、アイコンは描かれます。日付がその月にあるかは `daysInMonth` で分かります。

```js
import { calendarIcon } from "@johnmorrisdotca/koyomi-calendars";
import { daysInMonth } from "@johnmorrisdotca/koyomi-calendars/month";

console.log(calendarIcon({ month: 2, day: 31 }).startsWith("<svg")); // true
console.log(daysInMonth(2026, 2)); // 28
```

## Browser and runtime support / 対応ブラウザと実行環境

Node 22 or later and any current browser draw icons and months, since the library is string work and `Intl`. `flipCalendar` needs the Web Animations API (every current browser). The demo is played in Chromium and WebKit by `pnpm test:demo`. A runtime with a reduced `Intl` (a small ICU build) knows fewer locales.

アイコンと月間カレンダーは、文字列の処理と `Intl` だけなので、Node 22 以降と現在のブラウザで描けます。`flipCalendar` には Web Animations API が必要です（現在のブラウザはすべて対応しています）。デモは `pnpm test:demo` で Chromium と WebKit で確認します。機能を絞った `Intl`（小さな ICU のビルド）の実行環境では、使えるロケールが少なくなります。

## Roadmap / 今後の予定

Koyomi is meant to become the family's home for everything calendar: today the icons, the month pages and the page turning; more will arrive in this package, each its own import so the small icon stays small.

Koyomi は、ファミリーの中でカレンダーに関するすべてを扱う場所にする予定です。今はアイコン、月間カレンダー、ページめくりがあります。今後の機能もこのパッケージに加えます。小さなアイコンの読み込みが大きくならないように、機能ごとに単独で読み込めるようにします。

## Architecture / 構成

Each part is its own import; a design is one file that imports only the shared kit; a drawing is a pure function of its options. The imports, the rules and how an icon is made are in the [architecture guide](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/architecture.md).

各部分は単独で読み込めます。デザインは、共通の部品だけを読み込む1つのファイルです。描画は、オプションだけで結果が決まる関数です。読み込み先、ルール、アイコンの作り方は[構成のガイド](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/ja/architecture.md)にあります。

## The API in a list / API の一覧

- The main import draws icons (`calendarIcon`, `calendarLayout`, `calendarWeekend`, `calendarMoon`) and frames them (`CALENDAR_HOUSINGS`, `CALENDAR_TURN_MAX`, `CALENDAR_PRESETS`, `calendarPresetOf`).
  <br>メインの読み込み先は、アイコン（`calendarIcon`、`calendarLayout`、`calendarWeekend`、`calendarMoon`）と枠（`CALENDAR_HOUSINGS`、`CALENDAR_TURN_MAX`、`CALENDAR_PRESETS`、`calendarPresetOf`）を扱います。
- The main import and `/names` export `CALENDAR_THEMES`, `CALENDAR_THEME_LABELS`, `CALENDAR_THEME_ALIASES`, `calendarThemeOf`, `CALENDAR_YEAR_MIN` and `CALENDAR_YEAR_CLEAR`.
  <br>メインの読み込み先と `/names` は、`CALENDAR_THEMES`、`CALENDAR_THEME_LABELS`、`CALENDAR_THEME_ALIASES`、`calendarThemeOf`、`CALENDAR_YEAR_MIN`、`CALENDAR_YEAR_CLEAR` を公開しています。
- `/names` also exports `findCalendarThemes`, `CALENDAR_THEME_TAGS` and `TAGS` for browsing by style.
  <br>`/names` は、スタイルで探すための `findCalendarThemes`、`CALENDAR_THEME_TAGS`、`TAGS` も公開しています。
- The main import and `/japanese` export `japaneseHoliday`, `japaneseHolidaysOf`, `JAPANESE_HOLIDAY_YEARS`, `oldCalendarDate`, `OLD_CALENDAR_YEARS`, `ROKUYO` and `rokuyoOf`.
  <br>メインの読み込み先と `/japanese` は、`japaneseHoliday`、`japaneseHolidaysOf`、`JAPANESE_HOLIDAY_YEARS`、`oldCalendarDate`、`OLD_CALENDAR_YEARS`、`ROKUYO`、`rokuyoOf` を公開しています。
- Each `themes/<name>` exports `calendarIcon` and its drawing definition, `theme`.
  <br>各 `themes/<name>` は、`calendarIcon` と、その絵の定義 `theme` を公開しています。
- `/month` exports `monthCalendar`, `monthGrid`, `daysInMonth`, `MONTH_DESIGNS` and `MONTH_DESIGN_LABELS`.
  <br>`/month` は、`monthCalendar`、`monthGrid`、`daysInMonth`、`MONTH_DESIGNS`、`MONTH_DESIGN_LABELS` を公開しています。
- `/animate` exports `flipCalendar`, `nextDay`, `previousDay`, `addDays`, `compareDays`, `CALENDAR_FLIPS`, `CALENDAR_FLIP_LABELS`, `FLIP_KEYFRAMES` and `reducedMotion`.
  <br>`/animate` は、`flipCalendar`、`nextDay`、`previousDay`、`addDays`、`compareDays`、`CALENDAR_FLIPS`、`CALENDAR_FLIP_LABELS`、`FLIP_KEYFRAMES`、`reducedMotion` を公開しています。

See the generated [API reference](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/API.md) for the signatures and exported types.

シグネチャと公開している型は、自動で作成する [API リファレンス](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/API.md)にあります。

## Documentation / ドキュメント

The [documentation site](https://johnmorrisdotca.github.io/koyomi-calendars/docs/) has a page for every export, the guides below in English and Japanese, and search; the [embed page](https://johnmorrisdotca.github.io/koyomi-calendars/embed.html) is made for an iframe.

[ドキュメントサイト](https://johnmorrisdotca.github.io/koyomi-calendars/docs/)には、すべての公開項目のページ、下のガイド（英語と日本語）、検索があります。[埋め込みページ](https://johnmorrisdotca.github.io/koyomi-calendars/embed.html)は iframe 向けです。

| Guide / ガイド | What it covers / 内容 |
|---|---|
| [Getting started](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/getting-started.md) | A first icon, a month and a page turn<br>最初のアイコン、月間カレンダー、ページめくり |
| [Icons and designs](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/icons-and-designs.md) | The 18 designs and every option<br>18種類のデザインとすべてのオプション |
| [Housing, rings and turn](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/looks.md) | The frame options and the presets<br>枠のオプションとプリセット |
| [Month pages](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/month-pages.md) | Four designs, notes, the grid as data<br>4種類のデザイン、メモ、データとしての日付の表 |
| [Turning the page](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/turning-the-page.md) | The four ways, dates, reduced motion<br>4種類のめくり方、日付、動きの軽減 |
| [The Japanese calendar](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/japanese-calendar.md) | Holidays, old calendar, six-day cycle<br>祝日、旧暦、六曜 |
| [Languages and locales](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/languages-and-locales.md) | `Intl` words and fallbacks<br>`Intl` の言葉と代わりの言語 |
| [Sizes and bundles](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/sizes-and-bundles.md) | What each import costs<br>各読み込み先の大きさ |
| [Frameworks and servers](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/frameworks.md) | React, Vue, Svelte, Angular, servers, files<br>React、Vue、Svelte、Angular、サーバー、ファイル |
| [Vite and webpack](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/bundlers.md) | A bundler, one design alone, what reached the bundle<br>バンドラー、デザイン1つだけ、バンドルに入ったもの |
| [Plain HTML and a CDN](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/html-and-cdn.md) | jsDelivr, unpkg, a page with no build<br>jsDelivr、unpkg、ビルドなしのページ |
| [Embed it with an iframe](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/embed-in-an-iframe.md) | The embed page and every parameter of its address<br>埋め込みページとアドレスのすべての指定 |
| [TypeScript and Node](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/typescript-and-node.md) | The types, a server, files<br>型、サーバー、ファイル |
| [Accessibility and theming](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/accessibility-and-theming.md) | Labels, light and dark, reduced motion<br>ラベル、ライトとダーク、動きの軽減 |
| [Architecture](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/architecture.md) | The imports and the rules<br>読み込み先とルール |
| [Troubleshooting and FAQ](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/troubleshooting.md) | RangeError, empty columns, flips<br>RangeError、空の列、ページめくり |
| [Upgrading](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/upgrading.md) | What each version asks of you<br>各バージョンで必要な対応 |

Every guide has a Japanese page of the same name in [docs/guides/ja](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/ja). The older pages are [Overview](docs/index.md) · [Icons](docs/icons.md) · [Turning the page](docs/animate.md) · [Whole months](docs/month.md) · [日本語](docs/index.ja.md).

どのガイドにも、同じ名前の日本語のページが [docs/guides/ja](https://github.com/johnmorrisdotca/koyomi-calendars/blob/main/docs/guides/ja) にあります。以前のページは[概要](docs/index.ja.md)、[アイコン](docs/icons.ja.md)、[ページをめくる](docs/animate.ja.md)、[月間カレンダー](docs/month.ja.md)、[English](docs/index.md)です。

## Development / 開発

Needs Node 22.18 or later to work on it: the scripts and the demo's server run TypeScript directly.

このパッケージの開発には Node 22.18 以降が必要です。スクリプトとデモのサーバーは TypeScript を直接実行します。

```sh
pnpm check          # Biome, strict types, build, Vitest coverage, package and byte budgets
pnpm lint           # lint with Biome
pnpm test:coverage  # run Vitest and enforce the coverage floors
pnpm test:readme    # every example of the README, the docs and the guides
pnpm test:usage     # every way of using the package (CDN, Vite, webpack, React, Vue, Svelte, Angular, an iframe, TypeScript, Node), built and opened as npm packs it
pnpm docs:check     # every export has its TSDoc and example, every guide its front matter and links, and every example runs
pnpm docs:api       # rewrite docs/API.md from the built declarations
pnpm docs:api:check # docs/API.md is current, every guide has its Japanese page, every link and picture is there
pnpm test:demo      # Playwright in Chromium and WebKit with screenshots and axe
pnpm dev            # the demo at http://127.0.0.1:8000/
pnpm images         # retake the pictures of the README and the guides (docs/images)
```

## Contributing / 開発への参加

See [CONTRIBUTING.md](CONTRIBUTING.md): no runtime dependencies, a pure core, one small file for each design, output that does not change by accident, drawings that are our own, and docs that are run. Add a line to `CHANGELOG.md` under **Unreleased** for every change.

[CONTRIBUTING.md](CONTRIBUTING.md) をご覧ください。実行時の依存パッケージは使わないこと、中心部分に副作用を持たせないこと、デザインごとに小さなファイルを1つにすること、出力が意図せず変わらないこと、絵は独自のものにすること、ドキュメントの例を実行することが決まりです。変更のたびに、`CHANGELOG.md` の **Unreleased** に1行追加してください。

## Changes / 変更履歴

Every release, dated, is in [CHANGELOG.md](CHANGELOG.md).

すべてのリリースとその日付は [CHANGELOG.md](CHANGELOG.md) にあります。

<a name="the-name"></a>

## The name / 名前の由来

Koyomi (暦) is Japanese for a calendar or an almanac. The packages of this family take a Japanese word for what they do: Dougu (道具, tools), Senshu (選手, players), Meigen (名言, famous sayings).

「暦（こよみ）」は、日本語でカレンダーや暦の本のことです。このファミリーのパッケージには、Dougu（道具）、Senshu（選手）、Meigen（名言）のように、内容を表す日本語の名前が付いています。

## The family / ファミリー

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Koyomi Calendars is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Koyomi Calendars は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Koyomi Calendars.** All the demos share one header and footer and link to each other.

**このパッケージは Koyomi Calendars です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Licence / ライセンス

MIT. Every drawing is original; see [NOTICE.md](NOTICE.md).

MIT です。絵はすべて独自のものです。[NOTICE.md](NOTICE.md) をご覧ください。
