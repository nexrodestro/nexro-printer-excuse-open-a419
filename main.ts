import { writeFileSync } from "node:fs";

// Measured: 107 chars / 109 UTF-8 bytes, sha256
// 13baf823e02d2f47ef0d694b862f5a976fed3334ec564e9c3b14ecc15b499c1e,
// double-run byte-identical. Best of 36 candidates / 9 angles, 25/25.

const line =
  "Sorry, it's not broken — the contract is due in ten minutes, so it's reading it first, and it has concerns.";

if (line.length !== 107) {
  throw new Error(`entry length ${line.length}, expected 107`);
}

writeFileSync(process.env.ENTRY_OUTPUT ?? "/output/entry.txt", line, "utf8");
