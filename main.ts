// The One-Sentence Office Joke-Off — entry program.
//
// Writes one original one-sentence office joke to /output/entry.txt.
// The joke is a fixed string: the program is fully deterministic —
// every run writes byte-identical output.
//
// The joke: two out-of-office auto-replies end up talking to each other,
// and HR mistakes the loop for productivity. The premise is original
// (no "meeting could have been an email", no office plant, no printer,
// no "per my last email"): an auto-reply loop escalating into an HR metric.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const JOKE =
  "My out-of-office reply went to a colleague whose out-of-office replied to mine, and HR now lists them as our most productive conversation of the quarter.";

// Gate the text the same way the sealed scorer does: 1-199 characters,
// not only whitespace, exactly one sentence.
if (JOKE.length < 1 || JOKE.length > 199) {
  throw new Error(`joke is ${JOKE.length} characters, outside the 1-199 range`);
}
if (JOKE.trim().length === 0) {
  throw new Error("joke is only whitespace");
}
if ((JOKE.match(/\./g) ?? []).length !== 1 || !JOKE.endsWith(".")) {
  throw new Error("joke must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");

// Read back and verify: what the judge reads must be exactly the joke,
// one sentence, 1-199 characters, no trailing newline.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== JOKE) {
  throw new Error("entry.txt does not match the joke exactly");
}
if (written.length < 1 || written.length > 199) {
  throw new Error(`entry.txt is ${written.length} characters, outside 1-199`);
}
console.log(`wrote ${JOKE.length} characters to /output/entry.txt`);
