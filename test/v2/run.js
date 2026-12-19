import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import * as operations from "../../src/index.js";

const testRoot = await mkdtemp(path.join(os.tmpdir(), "read-v3-"));
const filePath = path.join(testRoot, "sample.json");

async function show(label, value) {
  console.log(`\n--- ${label} ---`);
  console.log(value);
}

try {
  await writeFile(filePath, JSON.stringify([
    { id: 1, name: "Alpha", group: "A" },
    { id: 2, name: "Beta", group: "B" },
    { id: 3, name: "Gamma", group: "A" }
  ], null, 2));

  console.log("V3 exports:", Object.keys(operations));
  await show("readAll", await operations.readAll(filePath));
  await show("readById", await operations.readById(filePath, 2));
  await show("readByIds", await operations.readByIds(filePath, [1, 3]));
  await show("readFirst", await operations.readFirst(filePath));
  await show("readLast", await operations.readLast(filePath));
  await show("readByIndex", await operations.readByIndex(filePath, 1));
  await show("readByPath", await operations.readByPath(filePath, "group", "A"));
  const finalContent = await readFile(filePath, "utf8");
  await show("Final JSON file content", JSON.parse(finalContent));
} finally {
  await rm(testRoot, { recursive: true, force: true });
}
