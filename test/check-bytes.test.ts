import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "vitest";

test("the sizes are checked from a folder reached through a link, whose name has a space", () => {
  const dir = mkdtempSync(join(tmpdir(), "koyomi-"));
  try {
    const link = join(dir, "a link");
    symlinkSync(process.cwd(), link, "dir");
    const printed = execFileSync(process.execPath, [join(link, "scripts", "check-bytes.ts")], { encoding: "utf8" });
    assert.match(printed, /budget 10000/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
