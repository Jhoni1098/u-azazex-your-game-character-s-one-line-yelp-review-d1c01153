// Draft candidates considered:
// 1. "★★☆☆☆ Would not be controlled again: my player skipped every cutscene, hoarded 400 potions, then rage-quit when the boss one-shot us at full health."
// 2. "★☆☆☆☆ Zero stars if I could: he respawned me into the same lava pit 47 times, went AFK mid-boss, and still blamed my 'clunky controls' in the chat."
// 3. "★★☆☆☆ Great reflexes, terrible boss: saves every potion for 'later', skips my entire backstory, then rage-quits and leaves me staring at a wall."
// Sharpened final: keeps the Yelp opener, stacks three concrete habits
// (cutscene-skipping, potion-hoarding, 47 identical lava deaths) in one
// escalating list, and lands the joke by having the player rage-quit and
// blame the character's controls for deaths the player caused.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "★★☆☆☆ Would not be controlled again: skipped every cutscene, hoarded 400 potions 'for later,' respawned me into the same lava 47 times, then rage-quit and blamed my controls.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if ([...line].length > 199) {
  throw new Error(`Entry is ${[...line].length} chars, over the 199 limit`);
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

const readBack = readFileSync(outputPath, "utf8").replace(/\n$/, "");
if (readBack !== line) {
  throw new Error("Read-back verification failed");
}

console.log(line);
console.log(`chars: ${[...line].length}`);
