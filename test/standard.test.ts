// The family's must-have list for a package (spx-stats docs/package-work.md, "The must-have list"; kazoku-ui docs/package-standard.md), as a check that fails when an item is missing.
// scripts/check-standard.mjs is kazoku-ui's templates/check-standard.mjs, copied unchanged and held to one recorded hash.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "vitest";
import { pageProblems } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { renderBuilder, renderDemo, renderEmbed } from "../scripts/page.ts";

const standard = (await import(new URL("../scripts/check-standard.mjs", import.meta.url).href)) as { STANDARD_VERSION: string; standardProblems(root: string): string[] };

const RECORDED = { version: "2026-12-28", sha256: "92606382af40e00e2bc7066de3eea9b834cdf6882caa6e28d7f483fb122b8da4" };

test("the check is kazoku-ui's, byte for byte", () => {
  assert.equal(standard.STANDARD_VERSION, RECORDED.version);
  assert.equal(createHash("sha256").update(readFileSync("scripts/check-standard.mjs")).digest("hex"), RECORDED.sha256);
});

test("this package has every item of the family's must-have list", () => {
  assert.deepEqual(standard.standardProblems("."), []);
});

test("every rendered demo page has its frame and the embed has the compact credits", () => {
  for (const [lang, root] of [["en", ""], ["ja", "../"]] as const) {
    const demo = renderDemo(lang, "");
    assert.match(demo, /<title>[^<]+<\/title>/);
    assert.match(demo, /<header>[\s\S]*<h1>[^<]*Koyomi Calendars/);
    assert.match(demo, /<a href="builder.html"/);
    assert.match(demo, /data-family-tabs/);
    assert.match(demo, /<footer class="fam-foot">[\s\S]*NOTICE.md/);
    assert.ok(demo.includes(`src="${root}kazoku-parts.js"`));
    const builder = renderBuilder(lang);
    assert.deepEqual(pageProblems(builder), []);
    assert.match(builder, /<kazoku-page-header [^>]*home="index\.html"/);
    assert.ok(builder.includes(`src="${root}kazoku-parts.js"`));
  }
  const embed = renderEmbed();
  assert.deepEqual(pageProblems(embed, { embed: true }), []);
  assert.doesNotMatch(embed, /<kazoku-page-header\b/);
});
