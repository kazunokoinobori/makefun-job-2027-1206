// job-2027 — make.fun entry for "Your Job in 2027: The Sharpest Line".
// One sentence, deadpan, first-person agent voice: by 2027 code review is
// the agent approving its own pull request. The insider detail (LGTM on a
// pull request) carries the joke; the snap is that the reviewer and the
// author are the same agent. No setup, no second joke — one beat, tight.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "By 2027, code review is me leaving LGTM on my own pull request and merging it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
