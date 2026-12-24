---
title: 日本の暦
section: how-to
order: 6
description: 日本の祝日、旧暦、六曜を、表から引かずに計算します。日めくりのページに表示することも、ふつうの関数として使うこともできます。
---

[English](../japanese-calendar.md)

このパッケージは、国民の祝日、旧暦の日付、六曜を計算します。関数はメインのインポートと`@johnmorrisdotca/koyomi-calendars/japanese`から使えます。`sun`と`roll`は3つすべてを、`plain`は祝日を表示できます。

![日本語の日めくりのデザイン。sunとrollは祝日、旧暦、六曜を列に表示し、plainは祝日を表示する](../../images/japanese-pages.png)

## 国民の祝日

`japaneseHoliday(year, month, day)`は、その日の祝日を返します。`JAPANESE_HOLIDAY_YEARS`の範囲外や祝日のない日には`null`を返します。改正後の国民の祝日に関する法律に沿って、日付が固定の祝日、月曜の祝日、春分の日と秋分の日、振替休日、国民の休日を扱います。春分と秋分の日付は近似計算で求めます。正式な日付は国立天文台が前年の2月に公表します。出典は[NOTICE.md](../../../NOTICE.md)を参照してください。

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

`japaneseHolidaysOf(year)`は、その年の祝日を、`YYYY-MM-DD`の日付をキーとし、`en`と`ja`の名前を持つ`Map`で返します。対象年の範囲外では`null`を返します。月間カレンダーのメモに表示するには、日付ごとに使う言語の名前を選び、オブジェクトに変換します。

```js
import { japaneseHolidaysOf } from "@johnmorrisdotca/koyomi-calendars/japanese";
import { monthCalendar } from "@johnmorrisdotca/koyomi-calendars/month";

const year = 2026;
const notes = Object.fromEntries([...(japaneseHolidaysOf(year) ?? [])].map(([date, holiday]) => [date, holiday.ja]));
const svg = monthCalendar({ year, month: 11, locale: "ja", notes });
console.log(svg.includes("文化の日"));
// true
```

## 旧暦

`oldCalendarDate(year, month, day)`は、旧暦（太陰太陽暦）の日付を`{ month, day, leap }`として返します。対象は1900年から2100年（`OLD_CALENDAR_YEARS`）で、それ以外は`null`です。

天文計算で日付や月番号を確定できない場合は`null`を返します。たとえば、2033年の冬至前後の旧暦の月には、従来の規則で複数の付け方があります。国立天文台の[旧暦2033年問題の解説](https://www.nao.ac.jp/news/blog/2023/20230829-koyomi.html)に、各案が示されています。

新月が真夜中に近い場合も`null`を返すことがあります。たとえば、2028年1月27日の新月は日本標準時の午前0時13分なので、この計算では1月26日と27日の旧暦の日付を確定しません。国立天文台の[2028年の朔・弦・望の予測](https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/cande/phenomena_py.cgi?year=2028)を参照してください。

```js
import { OLD_CALENDAR_YEARS, oldCalendarDate } from "@johnmorrisdotca/koyomi-calendars/japanese";

console.log(OLD_CALENDAR_YEARS.join(" to "));
console.log(JSON.stringify(oldCalendarDate(2026, 11, 2)));
console.log(oldCalendarDate(1850, 1, 1));
// 1900 to 2100
// {"month":9,"day":23,"leap":false}
// null
```

## 六曜

`rokuyoOf(year, month, day)`は、六曜（`ROKUYO`に6つとも並んでいます）のうち、その日の名前を`{ ja, reading, en }`として返します。旧暦の日付から求めるので、旧暦が求められない場合は`null`です。

六曜の初日は旧暦の月によって決まります。たとえば、旧暦の1月と7月の1日は先勝です。順序や一般的な読み方は、国立国会図書館の[六曜の解説](https://www.ndl.go.jp/koyomi/chapter3/s3.html)を参照してください。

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

## 日めくりのページで

`japanese: true`は、`sun`と`roll`の1日分のページの横の列に3つすべてを表示します。`{ holidays: true, oldDate: false, rokuyo: true }`のようなオブジェクトで、表示する項目を選べます。週末を1枚に描く場合は横の列に祝日名が入り、`plain`では曜日の下に祝日名が入ります。確定できない欄は空欄になります。日本語で表示するには`locale: "ja"`を指定します。

```js
import { calendarIcon } from "@johnmorrisdotca/koyomi-calendars";

const page = calendarIcon({ theme: "sun", month: 1, day: 1, year: 2027, locale: "ja", japanese: true });
console.log(page.includes('data-part="side"'));
const some = calendarIcon({ theme: "roll", month: 11, day: 3, year: 2026, locale: "ja", japanese: { holidays: true, oldDate: false, rokuyo: false } });
console.log(some.startsWith("<svg"));
// true
// true
```

## 週末と、自分の祝日名

`weekend: "split"`は、土曜とその次の日曜を、斜めの線で分けた1ページに描きます。対象は`sun`と`roll`で、年を渡したときの土曜か日曜だけです。それ以外の日は、ふつうの1日のページのままです。`calendarWeekend(year, month, day)`が、その2日を見つける補助関数です。

![土曜の週末ページと、月曜のふつうのページ。sunとroll](../../images/weekend-split.png)

`holidays`では、自分で祝日名を付けます。日付（`"2027-01-01"`）か毎年のその日（`"01-01"`）で指定し、文字列ひとつか、言語ごとの文字列にします。自分で付けた名前は、計算された名前より優先されます。ライブラリは、日本以外の国の祝日を一切知りません。自分の名前を渡してください。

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

## 日の丸、列、月

`mark`は、`sun`の日付の後ろにある赤い円を、自分のSVGの図形に置き換えます。-100,-100から100,100の枠の中に描きます。自分で書いたマークアップがそのまま出力され、スクリプト、スタイル、イベント属性、foreignObjectは使えません。この確認は書き間違いを見つけるためのもので、サニタイザーの代わりにはなりません。信頼できない人が作った`mark`は、先にサニタイザーに通してください。`columns: false`は、`sun`と`roll`の横の列をなくします。`moon: false`は、`plain`の月の満ち欠けをなくします（年を渡すと描かれます）。`calendarMoon(year, month, day)`は、月相を、1朔望月の8分の1を単位として返します（0が新月、2が上弦、4が満月、6が下弦）。平均の朔望月を使っているため、月相の変わり目の近くでは1日ずれることがあります。

```js
import { calendarIcon, calendarMoon } from "@johnmorrisdotca/koyomi-calendars";

const phase = calendarMoon(2026, 11, 2);
console.log(phase >= 0 && phase < 8, Number.isInteger(phase));
const bare = calendarIcon({ theme: "sun", month: 5, day: 5, year: 2026, columns: false, mark: '<circle r="60" fill="#c33"/>' });
console.log(bare.includes('data-part="side"'));
// true true
// false
```

## ここにないもの

`japaneseHoliday`が計算するもの以外の、どの国の祝日もありません。月間カレンダーのメモは、利用側で渡します。[月間カレンダー](month-pages.md)を参照してください。計算の出典は、リポジトリの[NOTICE.md](../../../NOTICE.md)に書かれています。
