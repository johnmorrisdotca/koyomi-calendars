---
title: The Japanese calendar
section: how-to
order: 6
description: Japanese public holidays, old calendar dates and the six-day cycle, computed and never looked up, on the tear-off pages and as plain functions.
---

[日本語](ja/japanese-calendar.md)

The package computes Japanese public holidays (`国民の祝日`), old calendar dates (`旧暦`) and the six-day cycle (`六曜`, rokuyō). The functions are available from the main import and `@johnmorrisdotca/koyomi-calendars/japanese`. The `sun` and `roll` designs can show all three, and `plain` can show the holiday.

![The tear-off designs in Japanese: sun and roll with the holiday, the old date and the six-day cycle in their columns, and plain with the holiday](../images/japanese-pages.png)

## Public holidays

`japaneseHoliday(year, month, day)` gives the holiday of a date, or `null` outside `JAPANESE_HOLIDAY_YEARS` and on days without holidays. It follows the Act on National Holidays as amended, including the fixed days, the Monday holidays, equinox days, substitute holidays and citizens' holidays. The package estimates the equinox dates. The National Astronomical Observatory of Japan publishes the official dates in February of the previous year. See [NOTICE.md](../../NOTICE.md) for sources.

```js
import { JAPANESE_HOLIDAY_YEARS, japaneseHoliday, japaneseHolidaysOf } from "@johnmorrisdotca/koyomi-calendars/japanese";

console.log(JAPANESE_HOLIDAY_YEARS.join(" to "));
console.log(japaneseHoliday(2026, 11, 3)?.en);
console.log(japaneseHoliday(2027, 1, 1)?.en);
console.log(japaneseHoliday(2026, 11, 4));
console.log(japaneseHoliday(1999, 1, 1));
const holidays = japaneseHolidaysOf(2026);
console.log(holidays?.size);
console.log(holidays?.get("2026-05-06")?.en);
// 2000 to 2099
// Culture Day
// New Year's Day
// null
// null
// 18
// Substitute Holiday
```

`japaneseHolidaysOf(year)` gives the whole year as a `Map` from `YYYY-MM-DD` to a holiday with an `en` and a `ja` name, or `null` outside the covered years. To display the holidays as month notes, select a name for each date and turn the entries into an object.

```js
import { japaneseHolidaysOf } from "@johnmorrisdotca/koyomi-calendars/japanese";
import { monthCalendar } from "@johnmorrisdotca/koyomi-calendars/month";

const year = 2026;
const notes = Object.fromEntries([...(japaneseHolidaysOf(year) ?? [])].map(([date, holiday]) => [date, holiday.en]));
const svg = monthCalendar({ year, month: 11, notes });
console.log(svg.includes("Culture"));
// true
```

## The old calendar

`oldCalendarDate(year, month, day)` gives the date in the old lunisolar calendar, as `{ month, day, leap }`, for 1900 to 2100 (`OLD_CALENDAR_YEARS`), or `null`.

The result is `null` when the astronomical calculation cannot settle a date or month number. For example, traditional rules give multiple ways to number the months around the winter solstice of 2033. The National Astronomical Observatory of Japan describes the alternatives in its [account of the 2033 problem](https://www.nao.ac.jp/news/blog/2023/20230829-koyomi.html).

A new moon close to midnight can also give `null`. The calculation leaves January 26 and 27, 2028 unresolved because the new moon falls at 00:13 on January 27 in Japan Standard Time. See the [Observatory's lunar phase predictions for 2028](https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/cande/phenomena_py.cgi?year=2028).

```js
import { OLD_CALENDAR_YEARS, oldCalendarDate } from "@johnmorrisdotca/koyomi-calendars/japanese";

console.log(OLD_CALENDAR_YEARS.join(" to "));
console.log(JSON.stringify(oldCalendarDate(2026, 11, 2)));
console.log(oldCalendarDate(1850, 1, 1));
// 1900 to 2100
// {"month":9,"day":23,"leap":false}
// null
```

## The six-day cycle

`rokuyoOf(year, month, day)` gives the day's name in the cycle of six (`ROKUYO` lists them) as `{ ja, reading, en }`, worked out from the old calendar date, or `null` where that cannot be settled.

The starting day of the cycle depends on the old-calendar month. For example, the first day of the first or seventh month is Senshō. See the [National Diet Library's guide to rokuyō](https://www.ndl.go.jp/koyomi/chapter3/s3.html) for the order and common readings.

```js
import { ROKUYO, rokuyoOf } from "@johnmorrisdotca/koyomi-calendars/japanese";

console.log(ROKUYO.length);
console.log(rokuyoOf(2026, 11, 2)?.reading);
console.log(rokuyoOf(2026, 11, 2)?.en);
console.log(ROKUYO.map((item) => item.reading).join(" "));
// 6
// Senshō
// Senshō (lucky in the morning)
// Taian Shakkō Senshō Tomobiki Senbu Butsumetsu
```

## On the tear-off pages

`japanese: true` adds all three to the side columns of single-date `sun` and `roll` pages. An object such as `{ holidays: true, oldDate: false, rokuyo: true }` selects individual fields. Weekend splits show holiday names in their side columns, and `plain` puts the holiday below the weekday. An uncertain cell stays empty. Set `locale: "ja"` for Japanese words.

```js
import { calendarIcon } from "@johnmorrisdotca/koyomi-calendars";

const page = calendarIcon({ theme: "sun", month: 1, day: 1, year: 2027, locale: "ja", japanese: true });
console.log(page.includes('data-part="side"'));
const some = calendarIcon({ theme: "roll", month: 11, day: 3, year: 2026, locale: "ja", japanese: { holidays: true, oldDate: false, rokuyo: false } });
console.log(some.startsWith("<svg"));
// true
// true
```

## Weekends and your own holiday names

`weekend: "split"` draws a Saturday and the Sunday after it on one page, cut by a diagonal, on `sun` and `roll`, and only when a year is given and the day is a Saturday or a Sunday. Any other day keeps its own page. `calendarWeekend(year, month, day)` is the helper that finds the pair.

![The weekend page on a Saturday, and an ordinary page on a Monday, for sun and roll](../images/weekend-split.png)

`holidays` names holidays yourself, by date (`"2027-01-01"`) or by day of every year (`"01-01"`), as one string or one per language. A name you give wins over the computed one. The library knows no holiday of any other country: give your own.

```js
import { calendarIcon, calendarWeekend } from "@johnmorrisdotca/koyomi-calendars";

console.log(JSON.stringify(calendarWeekend(2026, 11, 7)));
console.log(calendarWeekend(2026, 11, 9));
const split = calendarIcon({ theme: "sun", month: 11, day: 7, year: 2026, weekend: "split" });
console.log(split.includes('data-part="saturday"'), split.includes('data-part="sunday"'));
const named = calendarIcon({ theme: "sun", month: 7, day: 1, year: 2026, holidays: { "07-01": "Canada Day" } });
console.log(named.includes("Canada Day"));
// {"saturday":{"year":2026,"month":11,"day":7},"sunday":{"year":2026,"month":11,"day":8}}
// null
// true true
// true
```

## The sun's disc, the columns and the moon

`mark` replaces the red disc behind the day on `sun` with your own SVG shapes, drawn in a box from -100,-100 to 100,100: your own markup, written as given, with no scripts, styles, event attributes or foreign objects. That check catches mistakes and is not a sanitizer, so clean a mark from someone you do not trust with a sanitizer first. `columns: false` leaves the side columns off `sun` and `roll`. `moon: false` leaves the moon phase off `plain`, which draws it when a year is given. `calendarMoon(year, month, day)` gives the phase in eighths of a lunation (0 new, 2 first quarter, 4 full, 6 last quarter), a mean lunation that can be a day out near the turn of a phase.

```js
import { calendarIcon, calendarMoon } from "@johnmorrisdotca/koyomi-calendars";

const phase = calendarMoon(2026, 11, 2);
console.log(phase >= 0 && phase < 8, Number.isInteger(phase));
const bare = calendarIcon({ theme: "sun", month: 5, day: 5, year: 2026, columns: false, mark: '<circle r="60" fill="#c33"/>' });
console.log(bare.includes('data-part="side"'));
// true true
// false
```

## What is not here

No holiday of any country other than what `japaneseHoliday` computes. A month page takes its notes from you: see [Month pages](month-pages.md). The sources for the computing are named in the repository's [NOTICE.md](../../NOTICE.md).
