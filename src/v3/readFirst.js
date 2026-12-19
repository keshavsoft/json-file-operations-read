import { readRows } from "./file.js";
export default async function readFirst(filePath) {
  const rows = await readRows(filePath);
  const firstRow = rows[0] ?? null;
  return firstRow;
}