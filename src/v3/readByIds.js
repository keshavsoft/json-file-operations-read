import { readRows } from "./file.js";
export default async function readByIds(filePath, ids) {
  if (!Array.isArray(ids)) throw new TypeError("ids must be an array");
  const rows = await readRows(filePath);
  const wantedIds = new Set(ids);
  const foundRows = rows.filter((row) => wantedIds.has(row.id));
  return foundRows;
}