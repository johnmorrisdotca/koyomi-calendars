# Notice

Koyomi Calendars is MIT-licensed code (see [LICENSE](LICENSE)).

**Drawings.** Every drawing in this package is original: its own shapes, gradients and a stroke-drawn digit set. No image, font file, icon or logo from anyone else is used, and no design is named after a company or a product. The designs are inspired by looks that calendar pages have long had (a flip calendar, a tear-off pad, a spiral-bound wall page, a rounded tile) and copy none of them. No SPX, SPXN or SPXIS mark is in this package.

**Words.** The names of months and weekdays come from the `Intl` support of the reader's own browser or Node. The package ships no list of them. The Japanese labels and holiday names in the source are plain words of the language.

**Dates and the Japanese calendar.** All dates are computed. The public holidays follow the [Act on National Holidays](https://laws.e-gov.go.jp/law/323AC1000000178) (国民の祝日に関する法律) as amended, for 2000 to 2099. The computed dates for 2000 through 2027 match the [Cabinet Office's list](https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html). The equinox approximation was checked against the [National Astronomical Observatory of Japan's published dates for 2020 through 2050](https://www.nao.ac.jp/faq/a0301.html) (国立天文台).

The old calendar (旧暦) is computed from Jean Meeus, *Astronomical Algorithms*, 2nd ed. (1998), chapters 25 and 49, for 1900 to 2100. For uncertain month numbering, see the [Observatory's account of the 2033 problem](https://www.nao.ac.jp/news/blog/2023/20230829-koyomi.html). The package computes dates locally and includes Japanese public holidays only.

**Data.** The package holds no dataset and makes no network request.
