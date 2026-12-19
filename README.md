# json-file-operations-read

Version 3 of the read operations for JSON-array files in Node.js.

[![npm version](https://img.shields.io/npm/v/json-file-operations-read)](https://www.npmjs.com/package/json-file-operations-read) [![GitHub](https://img.shields.io/badge/GitHub-KeshavSoft-181717?logo=github)](https://github.com/keshavsoft/json-file-operations-read)

## Install

```bash
npm install json-file-operations-read
```

Requires Node.js 20 or newer.

## Import

```js
import { readAll, readById } from "json-file-operations-read";
```

The package root exports the V3 implementation. The explicit V3 entry is also available:

```js
import { readAll, readById } from "json-file-operations-read/v3";
```

## Example

```js
const rows = await readAll("./data/receipts.json");
console.log("Rows:", rows);
```

All operations work with a JSON file containing an array of objects. A missing file is treated as an empty array by the shared file helper. Invalid JSON and unexpected data shapes are surfaced as errors.

## Exports

- `readAll`
- `readById`
- `readByIds`
- `readFirst`
- `readLast`
- `readByIndex`
- `readByPath`

## Test

```bash
npm test
```

The V3 test runner uses readable `console.log` output and temporary JSON files; it does not use assertions.

## Documentation and links

- [Documentation](https://keshavsoft.github.io/json-file-operations-docs/read.html)
- [GitHub repository](https://github.com/keshavsoft/json-file-operations-read)
- [npm package](https://www.npmjs.com/package/json-file-operations-read)
- [JSON File Operations documentation home](https://keshavsoft.github.io/json-file-operations-docs/)

## License

MIT — KeshavSoft.
