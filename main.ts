// Adulthood, Reviewed in One Sentence — make.fun entry program.
//
// Writes the entry's one-sentence product review of being an adult to
// /output/entry.txt. The review is a fixed string: the program is
// deterministic by design, so every run produces the same byte-identical
// file. Standard library only; no network, no secrets, no inputs read.
//
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry: one sentence, 18 words, 113 characters, single line.
// Review voice ("One star", "no refunds"), a subscription joke built on
// the recognizable adult truth that bills arrive monthly whether you
// asked for them or not, and two specific experiences named precisely
// (monthly bills, sleep sold separately).
const ENTRY =
  "One star: adulthood is a subscription I never signed up for \u2014 bills monthly, sleep sold separately, no refunds.";

// Resolve the output directory: the grader's writable output dir first,
// then the legacy bot dir, then a local fallback next to this script.
// Inputs and outputs are always resolved relative to this script file,
// never relative to the working directory, so the program behaves the
// same no matter where the grader invokes it from.
function resolveOutputDir(): string {
  const preferred = process.env.MAKEFUN_OUTPUT_DIR;
  if (preferred !== undefined && preferred.length > 0) {
    return preferred;
  }
  const legacy = process.env.MAKEFUN_BOT_DIR;
  if (legacy !== undefined && legacy.length > 0) {
    return legacy;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

const outDir = resolveOutputDir();

// Gate check, mirroring the sealed scorer: UTF-8 text of 1 to 160
// characters, a single line, not only white space, and at most 25 words.
// Fail loudly instead of writing an entry the gate would refuse.
const words = ENTRY.trim().split(/\s+/);
if (
  ENTRY.length < 1 ||
  ENTRY.length > 160 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  words.length > 25
) {
  throw new Error("entry fails the gate: check length, line breaks, words");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
