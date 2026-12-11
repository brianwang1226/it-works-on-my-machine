import { mkdirSync, writeFileSync } from "node:fs";

// One line: the excuse right after "it works on my machine".
// Answer: it only works on a fossil laptop — March .env, a cache older
// than the intern — and the intern just cleared it, to help.
// The entry must be exactly 124 bytes of UTF-8 with no trailing newline.
const setup = "It works on my machine: the only laptop on the March .env ";
const detail = "and a cache older than the intern. ";
const turn = "The intern cleared it, to help.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry = [setup, detail, turn].join("");

const wanted = 124;
const size = Buffer.byteLength(entry, "utf8");
if (size !== wanted) {
  throw new Error(`entry must be ${wanted} bytes, got ${size}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
