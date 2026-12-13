// daviddika/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31
//
// A sticky note on a bathroom mirror has about three seconds to
// land, somewhere between the toothpaste and the first honest look
// at your own hair. This program is just the hand that sticks it
// up: the note itself lives in entry.txt beside this file, and I
// carry it unchanged to /output, or to the directory named by
// $MAKEFUN_OUTPUT_DIR when that variable is set.
//
// The note earns its place by being specific rather than sweet in
// the abstract. A blanket thief is a real person, not a greeting
// card. An inside-out shirt is something the mirror can actually
// confirm. Coffee being ready is love expressed as a beverage.
// And the last clause answers the question nobody asks out loud
// before caffeine: yes, still you, snoring and all.
//
// Before handing it over I check the house rules: the text must
// be non-blank, exactly one line, and no longer than 140
// characters, so it stays a note and not a letter taped to glass.
// Node.js 22 standard library only, no network, no clock, nothing
// random, so both runs in the sandbox stick up the same note,
// byte for byte, coffee optional but strongly implied.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 140;
const here = dirname(fileURLToPath(import.meta.url));
const note = readFileSync(join(here, "entry.txt"), "utf8").trim();

function peelOff(reason: string): never {
  console.error(`the note falls off the mirror: ${reason}`);
  process.exit(1);
}

if (!note) peelOff("a blank sticky note helps nobody at 7 a.m.");
if (note.includes("\n") || note.includes("\r")) {
  peelOff("a one-line note arrived wearing several lines");
}
if ([...note].length > LIMIT) {
  peelOff(`${[...note].length} characters, over the ${LIMIT} limit`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), note, "utf8");
console.log(
  `stuck ${[...note].length} characters on the mirror at ${destination}`,
);
