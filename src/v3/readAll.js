import { readRows } from "./file.js";
export default async function readAll(filePath) {
  const rows = await readRows(filePath);
  return rows;
}