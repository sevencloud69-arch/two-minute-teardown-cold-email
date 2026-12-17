// TWO-MINUTE TEARDOWN — cold email formula. Mock-judge winner A, fixed:
// specific first subject and ONE low-friction reply-'send' CTA.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula = [
  "SUBJECTS: 1) [trigger] at [Company] 2) Saw [trigger] — worth a look? 3) [Outcome] without [pain]?",
  "OPENER: Hi [FirstName] — saw [specific trigger: launch/hire/post] at [Company]. Teams like yours usually tell us [pain] costs them [metric/time].",
  "PITCH: [Product] helps [role] get [outcome] by [mechanism], without [usual hassle]. [Peer company] saw [result] in [timeframe].",
  "CTA: Want me to send a 2-min teardown for [Company]? Reply 'send' and I'll share it today. — [YourName]",
  "FOLLOW-UP (day 3): Hi [FirstName], floating this up — want the 2-min teardown, or should I close the loop? Either answer helps.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), formula, "utf8");
console.log(`wrote ${formula.length} chars to entry.txt`);
