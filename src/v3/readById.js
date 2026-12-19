import { readRows } from "./file.js";
export default async function readById(filePath, id) {
  const rows = await readRows(filePath);
  const foundRow = rows.find((row) => row.id === id);
  return foundRow ?? null;
}