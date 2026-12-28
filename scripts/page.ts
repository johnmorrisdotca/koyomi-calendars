// The pages: the demo and each doc, once in English and once in Japanese. A page is one language; the header's language picker goes to the same page in the other.
import { readFileSync } from "node:fs";
import { FAMILY_SCRIPT, FAMILY_WORDS, familyFooter, familyHead, familyHeader, type HeaderLink, withFamilyTabs } from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeadHtml, pageHeaderHtml, pageTitle } from "@johnmorrisdotca/kazoku-ui/page-frame";
import site from "../docs/site.json" with { type: "json" };
import { EMBED_TEXTS, PACKAGE_NAME, WORDS, type Lang } from "./words.ts";

export const id = "koyomi-calendars";
const { credits } = site;

/** Puts each element's words in it, from the data-say it carries: the page is complete before any script runs. */
function filled(html: string, lang: Lang): string {
  const all = { ...FAMILY_WORDS[lang], ...WORDS[lang] } as Record<string, unknown>;
  return html.replace(/(<(\w+)[^>]*\sdata-say="(\w+)"[^>]*>)(<\/\2>)/g, (whole, open: string, _tag: string, key: string, close: string) => {
    const text = all[key];
    return typeof text === "string" ? `${open}${text}${close}` : whole;
  });
}

/**
 * Opens the page in the visitor's language, in the family's order: ?lang= in the address, else the choice saved on the device, else the browser's language.
 * The Japanese pages have addresses of their own, so only ?lang= moves a visitor away from one.
 */
function languageScript(lang: Lang, root: string, here: string): string {
  return (
    `<script>(function(){var page=${JSON.stringify(lang)},key=${JSON.stringify(`${id}.page.lang`)},q=new URLSearchParams(location.search),want=q.get("lang");` +
    `if(want===null&&page==="en"){try{want=localStorage.getItem(key);}catch(e){}if(want===null)want=/^ja\\b/i.test(navigator.language)?"ja":"en";}` +
    `if(want!==page&&(want==="en"||want==="ja")){q.set("lang",want);location.replace(${JSON.stringify(otherUrl(lang, root, here))}+"?"+q+location.hash);return;}` +
    `try{localStorage.setItem(key,page);}catch(e){}if(q.has("lang")){q.delete("lang");var s=q.toString();history.replaceState(null,"",location.pathname+(s?"?"+s:"")+location.hash);}})();</script>`
  );
}

function scripts(lang: Lang, root: string, here: string, entry: string): string {
  return (
    `<script>${FAMILY_SCRIPT}</script>` +
    `<script>var familyLang=familyLanguage({id:${JSON.stringify(id)},words:${JSON.stringify({ en: WORDS.en, ja: WORDS.ja })}});` +
    `document.addEventListener("kazoku-languagechange",function(e){var l=e.detail.lang;if(l!==${JSON.stringify(lang)}&&(l==="en"||l==="ja")){var q=new URLSearchParams(location.search);q.set("lang",l);location.href=${JSON.stringify(otherUrl(lang, root, here))}+"?"+q+location.hash;}});</script>` +
    `<script type="module" src="${root}kazoku-parts.js"></script>` +
    `<script type="module" src="${root}${entry}"></script>`
  );
}

/** The address of the same page in the other language, from this one's. `here` is the path under the language's folder (`index.html`, `builder.html`). */
function otherUrl(lang: Lang, root: string, here: string): string {
  // `root` is the way up to the site's top from this page (the Japanese pages sit one folder down, in ja/).
  return lang === "ja" ? `${root}${here}` : `${root}ja/${here}`;
}

function shell(lang: Lang, root: string, here: string, links: HeaderLink[], body: string, entry: string): string {
  const builder = here === "builder.html";
  const what = builder ? "builderFrameWhat" : "demoFrameWhat";
  const description = builder ? "builderDescription" : "description";
  const texts = {
    en: { name: PACKAGE_NAME, what: WORDS.en[what], description: WORDS.en[description] },
    ja: { name: PACKAGE_NAME, what: WORDS.ja[what], description: WORDS.ja[description] },
  };
  const head = familyHead({ id, title: pageTitle(texts[lang], lang), description: texts[lang].description });
  const framed = builder
    ? body
        .replace("<!--frame:header-->", pageHeaderHtml(texts, { language: lang }))
        .replace("<!--frame:credits-->", pageCreditsHtml(undefined, { language: lang, href: credits.href }))
    : withFamilyTabs(body, {
        id,
        docs: lang === "ja" ? "../docs/ja/index.html" : "docs/index.html",
        api: `${root}api.html`,
      });
  const page = `<!doctype html>\n<html lang="${lang}"><head>${head}${languageScript(lang, root, here)}<link rel="stylesheet" href="${root}family.css"><link rel="stylesheet" href="${root}koyomi.css"></head>\n<body><main>${familyHeader({ id, links })}\n${framed}\n${familyFooter({ id, credits: credits.en, creditsJa: credits.ja, creditsHref: credits.href })}</main>${scripts(lang, root, here, entry)}</body></html>\n`;
  return filled(page, lang);
}

/** A demo page. `sizeRows` is the table of bytes, made by the build. */
export function renderDemo(lang: Lang, sizeRows: string): string {
  const root = lang === "ja" ? "../" : "";
  const w = WORDS[lang];
  let body = readFileSync(new URL("../demo/index.html", import.meta.url), "utf8");
  body = body.slice(body.indexOf("<!--family:header-->") + "<!--family:header-->".length, body.indexOf("<!--family:footer-->"));
  body = body.replace("{{sizeRows}}", sizeRows).replace(/\{\{(\w+)\}\}/g, (whole, key: string) => (key in w && typeof (w as Record<string, unknown>)[key] === "string" ? ((w as unknown as Record<string, string>)[key] as string) : whole));
  const links = [{ href: "builder.html", say: "builderLink" }, { href: lang === "ja" ? "../docs/ja/index.html" : "docs/index.html", say: "docs" }, { href: `${root}api.html`, say: "api" }];
  return shell(lang, root, "index.html", links, body, "demo.js");
}

/** The builder page: choose an icon or a month, see it, copy the code. */
export function renderBuilder(lang: Lang): string {
  const root = lang === "ja" ? "../" : "";
  const w = WORDS[lang];
  let body = readFileSync(new URL("../demo/builder.html", import.meta.url), "utf8");
  body = body.slice(body.indexOf("<!--family:header-->") + "<!--family:header-->".length, body.indexOf("<!--family:footer-->"));
  body = body.replace(/\{\{(\w+)\}\}/g, (whole, key: string) => (key in w && typeof (w as Record<string, unknown>)[key] === "string" ? ((w as unknown as Record<string, string>)[key] as string) : whole));
  const links = [{ href: "index.html", say: "demoLink" }, { href: lang === "ja" ? "../docs/ja/index.html" : "docs/index.html", say: "docs" }, { href: `${root}api.html`, say: "api" }];
  return shell(lang, root, "builder.html", links, body, "builder.js");
}

/** The iframe uses the compact credits line below the drawing. */
export function renderEmbed(): string {
  return readFileSync(new URL("../demo/embed.html", import.meta.url), "utf8")
    .replace("<!--frame:head-->", pageHeadHtml(EMBED_TEXTS))
    .replace("<!--frame:credits-->", pageCreditsHtml(undefined, { embed: true, href: credits.href }));
}
