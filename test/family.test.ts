// The package's entry in the shared family list and the README block built from it.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { familyBlockOf, familyReadmeBlock } from "@johnmorrisdotca/kazoku-ui/family-readme";
import { FAMILY, FAMILY_NOT_ON_NPM, FAMILY_PITCH } from "@johnmorrisdotca/kazoku-ui/family-template";

const read = (path: string) => readFileSync(path, "utf8").replace(/\r\n/g, "\n");
const id = (JSON.parse(read("package.json")) as { name: string }).name.replace(/^@[^/]+\//, "");

test("this package is in the family, with its Japanese name and a line on it", () => {
  const own = FAMILY.find((one) => one.id === id);
  assert.deepEqual(own, { id, name: "Koyomi Calendars", kana: "暦" });
  assert.match(FAMILY_PITCH[id] ?? "", /^(?:Japanese |[^A-Z.]).*[^.]$/);
  assert.ok(!FAMILY_NOT_ON_NPM.includes(id));
  assert.deepEqual(Object.keys(FAMILY_PITCH).sort(), FAMILY.map((one) => one.id).sort());
});

test("the README's family block is the one the writer makes", () => {
  assert.equal(familyBlockOf(read("README.md")), familyReadmeBlock(id));
});
