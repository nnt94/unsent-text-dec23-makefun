// One Sentence: The Text Message You Wish You Had Sent — make.fun entry
// "The Smaller Carton".
// Live verify 18:15 VN 23/12/2026: accepting submissions, status
// open, entry fee null (detail and quota), can_submit true,
// entries_made 0, submissionCount 608, paid places 1, pot $2.10,
// R1 cutoff 15:07 VN 24/12, deadline 15:10 VN 26/12. Program
// writes ONE sentence of at most 240 characters to
// /output/entry.txt (gate in kit RULES.txt: UTF-8 text 1-240
// characters, not only white space). Judge weighs whether it
// reads as a real unsent text, carries a concrete human moment,
// and a reader recognizes the feeling at once.
// Field scan: 610 readable titles at build time. Crowded motifs
// to avoid: hoodie (32 titles), voicemail (28), tomatoes (10),
// soup (19), porch (10), grey hoodie, spare key, Sunday coffee,
// parking lots, blue mug, emergency contact, dad pizza runs.
// Ten candidates, each a different concrete moment:
//  1. Eggs: i still buy the smaller carton of eggs because
//     buying the big one feels like admitting you're not coming
//     back for breakfast
//  2. Glasses: you left your reading glasses in my car and i
//     keep them in the glovebox like returning them would make
//     it official
//  3. Tire: learned how to change a tire today and cried
//     because you weren't there to say 'see, easy'
//  4. Alarms: i still set two alarms for your early shift,
//     just in case you ever ask me to wake you again
//  5. Recipe card: your handwriting is still on the fridge
//     list and i can't bring myself to cross off 'lemons'
//  6. Train seat: i saved you the window seat out of habit
//     and then put my bag there so nobody would ask
//  7. Plant: the basil you planted finally grew and my first
//     thought was to text you a photo like nothing happened
//  8. Jacket pocket: found your train ticket stub in my coat
//     and kept it because throwing it away felt too final
//  9. Voicemail greeting: i changed my voicemail greeting
//     today and hated that yours was the last voice on the old
//     one
// 10. Grocery aisle: saw your cereal on sale and put two boxes
//     in the cart before remembering i eat alone now
// Draft pick #1: the smaller carton is a tiny weekly decision
// that quietly measures absence — nobody buys eggs dramatically,
// which is exactly why it hurts. It avoids every crowded motif
// above and sounds like a text typed at the store, then deleted.
// Revision pass (23/12/2026): the draft ended on 'for breakfast',
// which left the door open. Adding 'anymore' closes it — the
// smaller carton is not a one-off, it is the new permanent size
// of a life that used to feed two. Rejected in the same pass:
// naming a day ('every sunday') because Sunday is already a
// crowded title word, and adding 'at the store' because the
// carton already puts the reader in the aisle without help.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "i still buy the smaller carton of eggs because buying the big one feels like admitting you're not coming back for breakfast anymore";

// Contract: one sentence, 1-240 characters, not only white space.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length < 1 || line.length > 240) {
  throw new Error(`entry is ${line.length} characters, gate allows 1-240`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/240 characters -> ${out})`);
