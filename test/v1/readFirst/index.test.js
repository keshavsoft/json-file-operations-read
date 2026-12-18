import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { readFirst } from "../../../src/index.js";

test("readFirst V1", async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), "ks-json-read-"));
  const file = path.join(directory, "data.json");
  const fixture = new URL("./input/json/sample.json", import.meta.url);
  await writeFile(file, await readFile(fixture));
  try {
    const result = await readFirst(file); assert.equal(result.name, "Alpha");
    
  } finally { await rm(directory, { recursive: true, force: true }); }
});
