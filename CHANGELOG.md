# Changelog

## [Unreleased]

## [0.5.2] - 2026-12-28

- The demo and the docs site have the family's new header, tabs, buttons and footer, from Kazoku UI 2.1.

## [0.5.1] - 2026-12-25

### Fixed

- The demo and the builder open in Japanese for a visitor who asks for it: with `?lang=ja` in the address, with a saved choice, or with a browser set to Japanese. They always opened in English before.
- A circle housing no longer hides the header of `cartoon` or the banner of `desk`, and rings on `roll` keep their metal colour.
- A holiday with no room in a weekend side column is left out instead of being drawn very large across the page.
- A long month name no longer runs off the bottom of the `sun` and `roll` weekend pages.
- A long month name stays inside the card of the `squircle` icon.
- `desk` draws the right small month for the years 1 to 99.
- `plain` places a holiday correctly on a page with no weekday.
- Weekdays in capitals follow the icon's language, so Turkish keeps its dotted İ and Greek drops its accent marks.
- Characters that SVG cannot hold are left out of holidays and notes, so a saved picture still opens.
- `mark` refuses more ways of writing a script, and takes text and element names that only look like one.
- A bundled script works on a page that does not name its character set: it starts, and a side column shows the old date without its mark.
- `addDays` and `compareDays` count a day past the end of any month, February included, on into the next month, day 0 back into the month before, and month 13 into the next year. For a day with a missing field or NaN, `addDays` now gives NaN fields where it gave 1 January.
- The builder opens when the size in its address is out of range.
- In the demo, a design chosen while the page is turning stays on the stage.

### Changed

- Icons and month pages are drawn many times faster after the first one.
- The site has a site map, so search engines can find every page.

## [0.5.0] - 2026-12-22

### Added

- **Find calendar designs by style.** The gallery and `findCalendarThemes` search tags in English, Japanese, French and Spanish. Get the vocabulary and each design's tag ids from `/names`.

### Changed

- The demo and builder use the shared page header and credits, and the embed uses a compact credits link. The shared styles and documentation tools come from kazoku-ui 1.3.
- The API reference generator runs and is type-checked as TypeScript.
- Development uses Biome and Vitest with enforced coverage floors. Playwright checks screenshots and accessibility, and pnpm enforces a seven-day dependency release age with an exception for family packages.

### Documentation

- The README is in English and Japanese.

## [0.4.1] - 2026-12-06

### Fixed

- Leap-day icons use the correct weekday in years 1 to 99. December 9999 month pages draw their grid and skip the next-month inset.
- The old Japanese calendar and six-day cycle return `null` for fractional days instead of treating them as whole days.
- Page turns preserve the current icon if drawing or animation setup fails. Assistive technology reads the destination date during a turn.
- The demo keeps previous and next within the supported dates and copies the selected size, language and scheme for a page turn. The builder includes every displayed month note on its own line in the copied code.
- Localized month names follow the same Gregorian calendar as the day numbers and grids.
- The old Japanese calendar and six-day cycle return `null` for invalid day numbers that roll over into the same month of another year.

### Documentation

- Cite the Japanese calendar's time conversion and six-day cycle, explain the January 2028 new moon in both guides, and check equinox and traditional Tanabata dates against the National Astronomical Observatory of Japan.
- Cite the published Japanese holiday and equinox dates, explain ambiguous old-calendar dates, and show how to turn a year's Japanese holidays into month notes in English and Japanese.

## [0.4.0] - 2026-12-06

### Added

- **`CALENDAR_THEME_LABELS` names each design in French and Spanish too** (`fr`, `es`), beside English and Japanese, for a picker in those languages. The icons themselves already write any language through `Intl`.

### Fixed

- **A weekend page's label joins its two days in the page's language**, through `Intl.ListFormat`: "samedi … et dimanche …", "sábado … y domingo …". It said " and " in every language but Japanese. English and Japanese are unchanged.

## [0.3.0] - 2026-11-04

### Changed

- **The demo's "Copy the code" and the builder's code section are kazoku-ui's `<kazoku-embed-panel>`** (kazoku-ui ^0.15.1; MODULES-364). Nothing they had is gone, and tests count it. The demo: "Draw it" and "Turn it" are the first two tabs. The builder: "A page", "One design alone" and "A file on a server" are tabs (a month has "A page" and "A file on a server"), with the four sizes 64, 96, 160 and 256 (they were a row of the builder's own choices; the address key `size` is kept), the choice of tab kept in the address (`format` in the builder, `embed` in the demo), and the same code as before for each. The words "Code for" and the Copy button are the panel's now ("Copy code").
- **Added by the panel**: the family's other ways a page is made (HTML from a CDN, React, Vue, Angular, Svelte and an iframe of the embed page), the picture made from the same choices beside the code, Open the embed page, Read the docs and the credit line. The code is written by `demo/embed-code.ts`, and `test/embed-code.test.ts` runs the call of every way and checks it draws what the package draws.
- The demo's code now says `locale: "ja"` on the Japanese page, as the stage already drew. `scripts/check-standard.mjs` is kazoku-ui 0.15's (the `embed-panel` item).

## [0.2.0] - 2026-11-03

### Added

- **A documentation site**, `scripts/docs-site.mjs` (the family's): a page for every export with its signature, parameters and a runnable example, the guides in English and Japanese, search and `llms.txt`, at https://johnmorrisdotca.github.io/koyomi-calendars/docs/. Every export now has a TSDoc summary, `@param`, `@returns` and an `@example` that runs when the site is built. This replaces the demo's small Markdown reader (`scripts/docs-site.ts`); the old pages `docs/*.md` stay in the repository.
- **An embed page**, `embed.html` on the demo site: a page made for an iframe that draws what its address says (`date`, `theme`, `scheme`, `preset`, `housing`, `rings`, `turn`, `locale`, `japanese`, or a whole month with `month=1`, `design` and `week`).
- **Every way of using the package, written and tested**: `examples/` (a CDN, jsDelivr and unpkg, turning the page, an iframe, Vite, webpack, React, Vue, Svelte, Angular, TypeScript, Node) and `pnpm test:usage`, which builds or runs each against the package as npm packs it, opens the pages in a browser, and checks the guides hold the same text. It runs in CI. Four new guides, each with its Japanese page: Vite and webpack, plain HTML and a CDN, embed it with an iframe, TypeScript and Node.
- **The family's must-have check**, `scripts/check-standard.mjs`, held by `test/standard.test.ts`.

### Changed

- The demo moves to `@johnmorrisdotca/kazoku-ui` ^0.12 (the header's language picker and theme switch).
- `pnpm docs:check` now checks the documentation site (every export's TSDoc and example, every guide's front matter and links, and runs every example); the check of `docs/API.md` and the Japanese twins is `pnpm docs:api:check`. The Docs workflow runs both.
- The demo's Docs link goes to the documentation site, and to its Japanese pages from the Japanese demo.
- The README opens with the package's thumbnail, and the demo carries it as its link preview (og:image) and publishes the card, a dark card and an icon on Pages at `thumbnail.png`, `thumbnail-dark.png` and `icon.png`.

### Documentation

- **Thirteen guides, each with a Japanese page, and a generated API reference.** `docs/guides/` has getting started, icons and designs, housing rings and turn, month pages, turning the page, the Japanese calendar, languages and locales, sizes and bundles, frameworks and servers, accessibility and theming, architecture, troubleshooting and upgrading; each has its Japanese page of the same name in `docs/guides/ja/`. `docs/API.md` is written from the built declarations (`pnpm docs:api`). The README is rewritten into sections around the same material.
- **Every example runs, and the documentation is checked.** `pnpm test:readme` now also runs the examples of the guides; `pnpm docs:check` fails when `docs/API.md` is out of date, a guide has no Japanese page or a different set of code blocks, a link or picture is missing, or an export is named nowhere. Both run in `.github/workflows/docs.yml`. `test/docs-language.test.ts` holds the guides' Japanese pages to the same one-language rule as the older pages.
- **Ten more pictures** in `docs/images/` (the looks, the months in dark and in Japanese, each month design, the tear-off pages, the weekend page and the sizes), made by `pnpm images`.
- New demo page: `demo/builder.html`, to choose an icon or a month and copy the code, in English and in Japanese.

## [0.1.1] - 2026-11-03

### Fixed

- **`squircle`: the year keeps the family's room.** With a year, the year sat 4.5 of 256 units from the bottom of its page; the family rule asks for 3% of the width (7.7). The day is drawn at 80 instead of 90 when a year is shown (90 without one), so the year ends 8.4 units above the page's bottom. A test holds it.

## [0.1.0] - 2026-11-02

First release. The calendar-page icons of meigen-sports 0.19, moved here to be a package of their own.

### Added

- **`calendarIcon`** and its seventeen designs, moved from meigen-sports 0.19.2 with the same options and byte-identical output for the same inputs (a test compares 2,704 drawings with meigen-sports' own, by hash). The ten names of meigen-sports 0.12 still work.
- **`squircle`, the 18th design**: a soft rounded tile in a teal-to-blue gradient, a white page with a coloured band and two binding tabs, a large bold day; light and dark.
- **One design alone**: each design is its own import (`@johnmorrisdotca/koyomi-calendars/themes/<name>`), about 9 kB minified (4 kB gzipped) with nothing else in it.
- **`housing`** (`circle` sets the icon on a disc), **`rings`** (spiral rings across the top, on the six designs without a binding of their own) and **`turn`** (a slight rotation), with the named presets `flat`, `disc`, `ringed`, `tilted` and `disc-ringed`. With none of them set, the output is unchanged.
- **`@johnmorrisdotca/koyomi-calendars/animate`**: `flipCalendar` turns the page from one day to the next or back, in four ways (`tear-down`, `fly-up`, `rip-corner`, `flip-down`), with `prefers-reduced-motion` respected, plus `nextDay`, `previousDay`, `addDays` and `compareDays`. About 3 kB, no dependency.
- **`@johnmorrisdotca/koyomi-calendars/month`**: `monthCalendar` draws a whole month in four designs (`poster`, `board`, `wall`, `desk`) for any month and year, a Sunday or Monday week start, locale words from `Intl` with the year before the month in Japanese, Saturday and Sunday tinted, per-day notes as data and no holiday data; `monthGrid` and `daysInMonth` give the weeks as data.
- The Japanese holiday, old calendar and six-day-cycle functions, moved from meigen-sports.
- A demo and docs on GitHub Pages, in English and in Japanese on separate pages.
