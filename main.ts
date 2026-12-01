// Release Notes From Real Life — entry program.
//
// Writes one brutally honest changelog line to /output/entry.txt.
// Fully deterministic: every run writes the exact same text.
// No network, no files read outside this repository.
import { mkdirSync, writeFileSync } from "node:fs";

// The line itself: a changelog entry for the morning-alarm habit.
// Concrete numbers (7 snoozes, 6 a.m., since 2019) carry the joke,
// the punch lands last, and the tone stays flat and unflattering.
const ENTRY =
  "v2.4.1 — Fixed: alarm snoozed 7 times before 6 a.m.; " +
  "root cause was me, pressing the button with my eyes closed since 2019.";

// Gate: the entry must be UTF-8 text of 1 to 160 characters,
// a single line, and not only white space.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(
    `entry length ${ENTRY.length} is outside the 1-160 character gate`,
  );
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
