import assert from "node:assert/strict";
import { test } from "vitest";
import { calendarIcon } from "../src/index.ts";
import { CALENDAR_THEMES, CALENDAR_THEME_TAGS, TAGS, calendarThemeOf, findCalendarThemes } from "../src/names.ts";

test("every design has sorted, unique, known tags with their parents", () => {
  const vocabulary = new Map(TAGS.map((tag) => [tag.id, tag]));
  assert.equal(vocabulary.size, TAGS.length);
  assert.deepEqual(Object.keys(CALENDAR_THEME_TAGS).sort(), [...CALENDAR_THEMES].sort());

  const used = new Set<string>();
  for (const theme of CALENDAR_THEMES) {
    const tags = CALENDAR_THEME_TAGS[theme];
    assert.ok(tags.length > 0, theme);
    assert.deepEqual(tags, [...new Set(tags)].sort(), theme);
    for (const id of tags) {
      const tag = vocabulary.get(id);
      assert.ok(tag, `${theme}: ${id}`);
      if (tag.parent !== undefined) assert.ok(tags.includes(tag.parent), `${theme}: ${tag.parent}`);
      used.add(id);
    }
  }
  assert.deepEqual(used, new Set(vocabulary.keys()));
});

test("each tag has four searchable translations and a valid parent chain", () => {
  const vocabulary = new Map(TAGS.map((tag) => [tag.id, tag]));
  for (const tag of TAGS) {
    assert.match(tag.id, /^[a-z]+(?:-[a-z]+)*$/);
    assert.match(tag.reading, /^[ぁ-ゖー]+$/u);
    for (const locale of ["en", "ja", "fr", "es"] as const) {
      assert.ok(tag[locale].trim(), `${tag.id}: ${locale} label`);
      assert.ok(tag.search[locale].length > 0, `${tag.id}: ${locale} search words`);
      for (const query of [tag.id, tag.reading, tag[locale], ...tag.search[locale]]) {
        assert.ok(query.trim());
        assert.ok(findCalendarThemes(query, { tag: tag.id }).length > 0, `${tag.id}: ${query}`);
      }
    }
    const seen = new Set([tag.id]);
    for (let parent = tag.parent; parent !== undefined; parent = vocabulary.get(parent)?.parent) {
      assert.ok(vocabulary.has(parent), `${tag.id}: ${parent}`);
      assert.ok(!seen.has(parent), `${tag.id}: repeated parent ${parent}`);
      seen.add(parent);
    }
  }
});

test("finds designs by kind in four languages, kana and romanization", () => {
  const deskThemes = ["flip", "desk", "plain"];
  for (const query of ["desk calendars", "卓上カレンダー", "たくじょうかれんだー", "takujo karenda", "calendrier de bureau", "calendario de sobremesa"]) {
    assert.deepEqual(findCalendarThemes(query), deskThemes, query);
  }
  assert.deepEqual(findCalendarThemes("bound pages"), ["loops", "shadow", "heavy", "cartoon", "flip", "curl", "soft", "desk", "squircle"]);
  const ringThemes = ["loops", "shadow", "heavy", "cartoon", "flip", "soft", "desk"];
  for (const query of ["ＲＩＮＧ－ＢＯＵＮＤ", "reliure a spirale", "encuadernacion en espiral"]) {
    assert.deepEqual(findCalendarThemes(query), ringThemes, query);
  }
  assert.deepEqual(findCalendarThemes("himekuri"), ["sun", "roll", "plain"]);
});

test("ranks exact names first and combines text with tag ids", () => {
  assert.equal(findCalendarThemes(" OUTLINE ")[0], "line");
  assert.equal(findCalendarThemes("Trazo")[0], "line");
  assert.equal(findCalendarThemes("desk")[0], "desk");
  assert.deepEqual(findCalendarThemes("desk ring-bound"), ["flip", "desk"]);
  assert.deepEqual(findCalendarThemes("long shadow coils"), ["shadow"]);
  assert.deepEqual(findCalendarThemes("bound pages", { tag: "desk" }), ["flip", "desk"]);
  assert.deepEqual(findCalendarThemes("", { tag: ["wall", "tear-off", "wall"] }), ["sun", "roll", "plain"]);
  assert.deepEqual(findCalendarThemes("", { tag: "wall" }), ["roll"]);
  assert.deepEqual(findCalendarThemes("", { tag: [] }), CALENDAR_THEMES);
  assert.deepEqual(findCalendarThemes("", { tag: "nonexistent" }), []);
  assert.deepEqual(findCalendarThemes(), CALENDAR_THEMES);
  assert.deepEqual(findCalendarThemes("   "), CALENDAR_THEMES);
  assert.deepEqual(findCalendarThemes("nonesuch-koyomi"), []);
});

test("the finder returns renderable ids while the single lookup reads names", () => {
  assert.equal(calendarThemeOf("classic"), "pins");
  assert.equal(calendarThemeOf("desk calendars"), null);
  for (const theme of findCalendarThemes("desk calendars")) {
    assert.ok(calendarIcon({ theme, month: 12, day: 22 }).startsWith("<svg"), theme);
  }
});
