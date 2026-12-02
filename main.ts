// Release Notes From Real Life — make.fun entry.
// Writes one original single line to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `v2.4.1 — Fixed: 3 a.m. wake-ups now snooze the brain instead of the alarm. Known issue: the chair is still a wardrobe.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
