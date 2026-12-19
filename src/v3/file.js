import { readFile } from "node:fs/promises";

export async function readRows(filePath) {
  try {
    const fileContent = await readFile(filePath, "utf8");
    const parsedData = JSON.parse(fileContent);

    if (!Array.isArray(parsedData)) {
      throw new TypeError(`Expected a JSON array in ${filePath}`);
    }

    return parsedData;
  } catch (error) {
    if (error?.code === "ENOENT") return [];
    throw error;
  }
}
