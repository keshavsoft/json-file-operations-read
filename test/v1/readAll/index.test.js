import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { readAll } from "../../../src/index.js";

test("readAll V1", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "ks-json-read-"));
  const file = path.join(directory, "data.json");
  const fixture = new URL("./input/json/sample.json", import.meta.url);
  await writeFile(file, await readFile(fixture));
  try {
    const result = await readAll(file); assert.equal(result.length, 2);
    
  } finally { await rm(directory, { recursive: true, force: true }); }
});
