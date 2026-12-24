// A bundler keeps a pattern's characters as they are written, and a page with no charset reads them as other ones: the pattern then
// matches something else, or the script does not start.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import ts from "typescript";
import { test } from "vitest";

test("no pattern in the source holds a raw character above ASCII", () => {
  const raw: string[] = [];
  for (const name of readdirSync("src", { recursive: true, encoding: "utf8" }).filter((file) => file.endsWith(".ts"))) {
    const source = ts.createSourceFile(name, readFileSync(`src/${name}`, "utf8"), ts.ScriptTarget.Latest, true);
    const visit = (node: ts.Node): void => {
      if (node.kind === ts.SyntaxKind.RegularExpressionLiteral && /[^\x20-\x7e]/.test(node.getText(source))) raw.push(`${name}: ${node.getText(source)}`);
      ts.forEachChild(node, visit);
    };
    visit(source);
  }
  assert.deepEqual(raw, []);
});
