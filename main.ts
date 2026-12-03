import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Seriously Upgraded Fried Rice Recipe: one complete recipe that
// turns a plain bowl of cooked rice into a seriously upgraded fried
// rice, in at most 1000 characters of plain text. Written to
// /output/entry.txt for the sealed gate scorer; stdout alone scores
// Valid 0. The recipe must carry exact amounts (sauce, protein,
// vegetables, egg, aromatics), steps with times and heat levels, two
// variation ideas, and three tips for grains that stay separate,
// smoky and never soggy.
const MAX_CHARS = 1000;

// The upgrade: chili crisp folded in at the end, sauce poured around
// the smoking wok edge so it caramelises and smokes (wok hei), and a
// lime wedge to cut the richness. Everything a beginner needs is on
// the page: amounts, heat, times, order.
const TEXT = `SMOKY CHILI-CRISP FRIED RICE (serves 2; 3 cups rice)
Sauce: 1 tbsp soy + 1 tsp each dark soy, oyster sauce, sugar; 1/2 tsp white pepper.
Prep: 2 eggs beaten; 150g chicken thigh, 1cm cubes; 1 cup frozen peas+corn; scallions x3, whites/greens apart; 3 garlic, minced; 1 tsp ginger grated; 1 tbsp chili crisp; 2 tbsp oil.
1. Wok on high till smoking: 1 tbsp oil, scramble eggs 30 sec; out.
2. High heat, rest of oil: chicken 3-4 min, browned; garlic, ginger, scallion whites 30 sec.
3. Rice in, spread flat, 1 min to crisp, toss 2 min.
4. Sauce around wok edge (sizzles, smokes); toss 1 min. Peas, corn, eggs, greens, chili crisp; toss 30 sec. Lime to serve.
Variations: (1) 150g peeled shrimp instead of chicken, +1 tsp fish sauce. (2) Veg: 200g mushrooms seared hard + 1 tsp miso in sauce.
Tips (separate, smoky, never soggy): (1) Day-old cold rice; break clumps by hand. (2) Two batches: wok stays ripping hot, fries not steams. (3) Sauce last, round the edge, never on rice: dry, smoky grains.`;

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

const charCount = [...TEXT].length;

if (charCount < 1) fail("entry is empty");
if (charCount > MAX_CHARS) {
  fail(`entry is ${charCount} characters, over the ${MAX_CHARS} limit`);
}
if (TEXT.trim().length === 0) fail("entry is only whitespace");
// Completeness per the brief: sauce, prep with amounts, steps with
// heat and times, two variations, three tips. Refuse to write an
// entry that is missing any of them.
for (const needed of ["Sauce:", "Prep:", "Variations:", "Tips", "high", "min", "sec"]) {
  if (!TEXT.includes(needed)) fail(`entry is missing "${needed}"`);
}
const numbered = TEXT.match(/\(\d\)/g) ?? [];
if (numbered.length < 5) {
  fail(`entry needs 2 variations and 3 tips, found ${numbered.length} numbered items`);
}
for (const tipWord of ["separate", "smoky", "soggy"]) {
  if (!TEXT.toLowerCase().includes(tipWord)) fail(`tips must address "${tipWord}"`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

console.log(TEXT);
console.log(
  `OK: ${charCount}/${MAX_CHARS} characters, written to ${join(outDir, "entry.txt")}`,
);
