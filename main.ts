// The Funniest One-Line Excuse for Forgetting a Birthday — one
// line, max 200 characters, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  "I remembered your birthday at 3am, congratulated you in a dream, and woke up legally convinced I'd done my part.";

// Why this line, in detail:
// - It starts by denying the crime: the speaker did remember, at
//   3am, the least useful hour a memory can possibly arrive.
// - Congratulating someone "in a dream" is the absurd upgrade —
//   the effort was real, it just happened in a jurisdiction where
//   the birthday person could not receive it.
// - "Legally convinced" is the pivot phrase: it borrows courtroom
//   certainty for a claim no court would touch, and it explains
//   why no follow-up text was ever sent.
// - "I'd done my part" ends on smug completion rather than
//   apology, so the excuse indicts the speaker while sounding
//   proud of itself — the most human failure mode there is.
// - No calendar, no Facebook reminder, no dead phone: the premise
//   is fresh because the memory worked and reality lost anyway.
const cap = 200;
for (const cue of ['3am', 'dream', 'legally convinced']) {
  if (!entry.includes(cue)) throw new Error(`Missing ${cue}`);
}
if (entry.includes('\n')) throw new Error('Entry must be one line');
if (entry.length > cap) throw new Error(`Over ${cap} chars: ${entry.length}`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
