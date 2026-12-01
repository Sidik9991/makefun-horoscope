// Funniest One-Line Programmer Horoscope — entry program (Node stdlib only).
// Writes a single horoscope line (<160 chars) to /output/entry.txt.
// Deterministic: the same line every run; never exits non-zero on content.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Venus enters your standup: you will say 'no blockers' while blocked on the same ticket since Tuesday.";

function main(): void {
  // Gate guard: keep the line within the sealed scorer's 1..159 chars.
  // Shrink-to-fit, never fail: trim trailing words until it fits.
  let line = LINE;
  while (line.length > 159) {
    const cut = line.lastIndexOf(" ");
    line = cut > 0 ? line.slice(0, cut) : line.slice(0, 159);
  }
  line = line.trim();
  // Fallback stays in horoscope voice and well under the gate (101 chars
  // for the main line, so this branch never runs in practice).
  if (line.length === 0) line = "Venus enters your standup: you will say no blockers today.";
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
}

main();
