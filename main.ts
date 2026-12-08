// One-Line Memecoin Pitch — make.fun entry.
// Writes the final one-sentence pitch to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), validates it against the gate
// (UTF-8 text, 1–160 characters, not only whitespace), and reads it back
// to confirm the file is byte-identical to what was written.
// The output folder is never deleted or recreated; it may be a mounted
// volume. Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "$ALMOSTDONE — it has been 99% loaded since 2021, and we call that a roadmap.";

function validateGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`gate: entry must be 1-160 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry must not be only whitespace");
  }
  // Must survive a UTF-8 round trip unchanged.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("gate: entry is not valid UTF-8 text");
  }
}

function main(): void {
  validateGate(ENTRY);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  const payload = Buffer.from(ENTRY, "utf8");
  writeFileSync(outPath, payload);

  const readBack = readFileSync(outPath);
  if (!readBack.equals(payload)) {
    throw new Error("read-back mismatch: entry.txt is not byte-identical");
  }
  validateGate(readBack.toString("utf8"));
}

main();
