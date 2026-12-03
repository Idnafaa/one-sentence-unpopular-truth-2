// One Sentence, One Unpopular Truth — make.fun bounty
// u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// Gate: writes exactly ONE sentence (UTF-8, 1-200 characters) to entry.txt
// in the output dir (MAKEFUN_OUTPUT_DIR, default /output).

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The line is built from its two beats so the structure stays visible:
// beat one names the ritual everyone recognises, beat two delivers the
// quiet ending nobody says out loud. Joined, they form a single sentence.
const BEAT_RITUAL =
  "Half of adult friendship is two people saying 'we should meet up soon'";
const BEAT_ENDING = "until one of them moves away.";
const LINE = `${BEAT_RITUAL} ${BEAT_ENDING}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
