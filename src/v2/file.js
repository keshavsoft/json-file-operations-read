import { readFile } from "node:fs/promises";

export async function readRows(filePath) {
  try {
    const parsed = JSON.parse(await readFile(filePath, "utf8"));

    return parsed;
  } catch (error) {
    if (error?.code === "ENOENT") return [];
    throw error;
  };
};