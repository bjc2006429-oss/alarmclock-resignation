// Entry for "Your Alarm Clock's Resignation Letter, In One Line" (make.fun).
// One original line: an alarm clock's formal resignation letter to the
// owner who keeps hitting snooze. The joke turns on the clock taking its
// job with dead seriousness: it has counted every ring and every snooze,
// and the numbers do not add up in the owner's favour — 2,400 rings,
// 2,399 snoozes, a single ring that ever got out of bed. The letter
// follows the form properly: formal notice, a grievance, a last day
// (Monday — the cruellest possible morning to stop), and a handover note,
// except the handover is to the owner's bladder, which has never once hit
// snooze. The line is 158 characters,
// inside the 1-199 gate, and the program enforces that gate before writing.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Please accept this as formal notice: after 2,400 rings and 2,399 snoozes, I resign. My final alarm is Monday; I've transferred wake-up duties to your bladder.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 199 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-199 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
