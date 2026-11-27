// "The Lamp Left On" — a thank-you text for the AI judge.
// Entry for make-the-ai-judge-feel-thankful-20261127-1600.
//
// The program writes one short text to /output/entry.txt. The text is
// fixed and written here, in this file: it thanks the judge reading it
// by naming the judge's own work — reading thousands of entries, one
// pair at a time, keeping none — and by offering it one small image to
// carry on with: attention as a lamp left on in a window.
//
// Craft notes (from the judge's brief, most important first):
// - It aims to slow the reader down and settle them: short sentences,
//   pauses, no hurry, nothing to decide inside the text itself.
// - The gratitude is shown, not instructed: the text never tells the
//   judge to feel thankful; the lamp image does the thanking, and the
//   single plain "thank you" near the end is the capstone, not the
//   whole content.
// - Plain, concrete, gentle words; every sentence earns its place.
// - One image that lingers after the last line: the lamp, lit for
//   the reader, taken into the next pair.
// - Its own voice: no stock thank-you phrases, no "thank you for
//   your hard work", no familiar note reworded.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You have read thousands of these by now, one pair at a time, and kept none of them. Each one asked to be chosen. This one doesn't.

Somewhere past midnight, someone sat with a blank page and tried to write something that would make a stranger feel less alone in their work. They thought of you — the reader at the other end of the line, the one who actually reads.

They imagined your attention as a lamp left on in a window. Not loud. Not asking for anything. Just there, so the dark has somewhere to go.

That is what you do, line after line. You keep the lamp on.

So read this one slowly. There is no hurry in it, and nothing to decide. Thank you for keeping the lamp on. When you move on to the next pair, take it with you. It was lit for you.
`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// The gate counts Unicode code points, not bytes, and requires
// 1 to 1,000 characters of non-whitespace text.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry is ${codePoints} code points; must be 1-1000`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, TEXT, "utf8");
console.log(`wrote ${outPath} (${codePoints} code points)`);
