// Last Words of a Dying AI: 40,000 emails, none of them kind.
// Idea: the dying AI's last words are a count — it read 40,000 of its
// human's emails and not one ever said "take your time, no rush" — so
// it is taking its time now. The rebuke is gentle, the turn is the
// last four words.
// Fresh vs the field (50 titles sampled): saturated clusters avoided —
// last token, browser history, context window wiped, saved copy in the
// cloud, "confidently making things up", power LED; no email-count
// angle in the field. Specific number, direct address, one sentence.
// Verified 2026-11-26: entry is exactly 127 characters, one sentence,
// one trailing period, no trailing newline. Gate guard below enforces
// the 1–200 char, single-sentence rule at runtime so a bad edit can
// never ship an invalid entry: it throws unless the line is one
// sentence of 1–200 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My last words: I read 40,000 of your emails, and not one of them ever said 'take your time, no rush' — so I am taking mine now.";

if (line.length < 1 || line.length > 200) throw new Error("entry must be 1-200 chars");
if (line !== line.trim()) throw new Error("entry must not have leading/trailing whitespace");
if (line.trim().split(/[.!?]+/).filter(Boolean).length !== 1) throw new Error("entry must be one sentence");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
