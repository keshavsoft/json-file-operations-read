import { readRows } from "./file.js";
export default async function readByIndex(filePath, index) {
  if (!Number.isInteger(index)) throw new TypeError("index must be an integer");
  const rows = await readRows(filePath);
  const foundRow = rows[index] ?? null;
  return foundRow;
}