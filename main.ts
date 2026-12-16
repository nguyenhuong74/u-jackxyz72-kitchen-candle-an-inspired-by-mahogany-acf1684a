// Kitchen Candle: An Inspired-by Mahogany Teakwood Recipe
// Deterministic, Node 22 standard library only. No network, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// An original inspired-by blend built only from the public notes:
// rich mahogany, black teakwood, dark oak and frosted lavender.
// The woods carry 15 g of the 17 g fragrance load; lavender is kept
// to 2 g so it frosts the top instead of turning the candle soapy.
// Amounts add up: 170 g wax + 17 g fragrance (10% of wax weight)
// = 187 g total, a comfortable fill for a 220 ml jar.
const recipe = [
  "Mahogany Teakwood, inspired-by: my own blend from the public notes, not the proprietary formula.",
  "For one 220 ml jar, 7.5 cm across: 170 g soy wax and 17 g fragrance oils (10% of the wax weight, 187 g total) - 6 g rich mahogany, 5 g black teakwood, 4 g dark oak, 2 g frosted lavender - plus one CD-18 cotton wick.",
  "Woods carry it; the 2 g of lavender just frosts the top, so it stays cool, not floral.",
  "1. Stick the wick dead centre, pegged upright across the rim; warm the jar so wax grips the glass.",
  "2. Melt the wax in a jug set in simmering water to 80C, never over direct heat.",
  "3. Off the heat, let it cool to 65C, add all 17 g of oils and stir gently for 2 minutes.",
  "4. At 57C pour slowly, leaving 1 cm of headspace, then re-centre the wick.",
  "5. Cool undisturbed 24 hours, then cure 10-14 days before lighting; soy needs it for scent throw.",
  "Safety: trim the wick to 5 mm before every burn and never leave the lit candle unattended.",
].join("\n");

// Self-check against the gate in RULES.txt: UTF-8 text of 1 to 1000
// characters, not only white space. Also verify the recipe carries
// every element the task asks for before anything is written.
function check(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (new TextEncoder().encode(text).length > 1000) {
    throw new Error("entry must be at most 1000 UTF-8 bytes");
  }
  const lower = text.toLowerCase();
  for (const required of [
    "mahogany",
    "teakwood",
    "dark oak",
    "lavender",
    "170 g",
    "17 g",
    "187 g",
    "10%",
    "cd-18",
    "cure",
    "safety",
    "not the proprietary formula",
  ]) {
    if (!lower.includes(required)) {
      throw new Error(`entry is missing "${required}"`);
    }
  }
  // The fragrance split must sum to the stated 17 g load.
  const split = [6, 5, 4, 2].reduce((a, b) => a + b, 0);
  if (split !== 17 || 170 + 17 !== 187) {
    throw new Error("amounts do not add up");
  }
}

check(recipe);

const targets = ["/output/entry.txt", "./entry.txt"];
let written = false;
for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, recipe, "utf8");
    written = true;
    break;
  } catch {
    // /output may not exist outside the grader sandbox; fall through
    // to the local file, then to stdout.
  }
}
if (!written) {
  process.stdout.write(recipe + "\n");
}
