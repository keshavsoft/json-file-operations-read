import { readRows } from "./file.js";
export default async function readByPath(filePath, propertyPath, value) {
  if (typeof propertyPath !== "string" || !propertyPath.trim()) {
    throw new TypeError("propertyPath must be a non-empty string");
  }
  const propertyKeys = propertyPath.split(".");
  const rows = await readRows(filePath);
  const foundRows = rows.filter((row) => {
    const actualValue = propertyKeys.reduce(
      (currentValue, key) => currentValue == null ? undefined : currentValue[key],
      row
    );
    return actualValue === value;
  });
  return foundRows;
}