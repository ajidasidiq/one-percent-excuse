// The One Percent Excuse — make.fun bounty
// u-pad1221-the-one-percent-excuse-81abf91a
//
// A laptop, down to its last percent of battery, spends it on the one
// thing it has left to say: it quits. The program writes exactly that
// one line to /output/entry.txt and prints it to stdout too, so the
// line is the program's whole output either way you run it. No network,
// no input, no secrets — just the line.

import { mkdirSync, writeFileSync } from "node:fs";

// The laptop's own words, in its own voice, as the battery hits one
// percent: ninety-nine percent went to its user, the last percent is
// spent handing in its notice.
const line =
  "I gave you ninety-nine percent and kept the last one percent for myself — this is my resignation letter.";

// The gate only takes a single line of 1 to 200 characters, so refuse
// to write anything that breaks that shape instead of shipping it.
function validateEntry(text: string): string {
  const entry = text.trim();
  if (entry.length < 1 || entry.length > 200) {
    throw new Error("Entry must be one line of 1-200 characters.");
  }
  if (/[\n\r\u0000-\u001F\u007F]/.test(entry)) {
    throw new Error("Entry must be a single line with no line breaks or control characters.");
  }
  return entry;
}

const entry = validateEntry(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
