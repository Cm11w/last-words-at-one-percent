import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Last Words at One Percent — entry line.
// Concept: the battery dies mid-navigation on the final turn, still
// recalculating the route. The explicit "1% left" anchors the dying
// battery, "my last word" frames the joke as literal last words, and
// the closing imperative hands the drive to the owner. Specific to the
// navigation screen, fresh versus the saturated goodbye / charger /
// "one more scroll" field, and short enough to plausibly be a dying
// phone's final words.
const ENTRY: string =
  "1% left. Last turn. My last word is 'recalculating' — finish this drive by vibes.";

const OUTPUT_PATH: string = "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf-8" });
