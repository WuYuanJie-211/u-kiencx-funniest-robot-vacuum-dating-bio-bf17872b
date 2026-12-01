import { mkdirSync, writeFileSync, readFileSync, chmodSync, statSync } from "node:fs";

const LINE =
  "Single, 4 inches tall, great at going in circles. I remember every crumb you've ever dropped. My ex rated me 1 star: 'He sucked. Literally. Then he left.'";

const MAX_CHARS = 160;
if (LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
}
if (LINE.endsWith("\n") || LINE !== LINE.trim()) {
  throw new Error("line must not have leading or trailing whitespace");
}

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, { encoding: "utf8" });
chmodSync(OUT_FILE, 0o644);

const back = readFileSync(OUT_FILE, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt content mismatch after write");
}
const mode = statSync(OUT_FILE).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`entry.txt mode is ${mode.toString(8)}, expected 644`);
}

console.log(`Wrote ${OUT_FILE} (${LINE.length} chars, mode 644)`);
