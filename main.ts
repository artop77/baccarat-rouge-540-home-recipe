import { mkdirSync, writeFileSync } from "node:fs";

function buildRecipe(): string {
  return `BACCARAT ROUGE 540 — HOME RECIPE (inspired-by, 10 ml eau de parfum, 20%)
Buy (perfume suppliers / aromatherapy shops): saffron threads, jasmine absolute, amberwood accord, ambergris tincture 3%, fir balsam absolute, cedarwood oil, ambroxan crystals, oakmoss absolute, cane sugar, perfumer's alcohol.
1. Concentrate: in a 10 ml amber bottle mix saffron 2 drops, jasmine 6, amberwood 10, ambergris 4, fir balsam 5, cedar 4, ambroxan 3, oakmoss 2.
2. Sweeten: dissolve 0.1 g cane sugar in 1 ml warm alcohol, stir in.
3. Dilute: top up to 10 ml with perfumer's alcohol (20% concentrate).
4. Macerate 4 weeks, cool dark place, shake weekly. Ready when the sharp alcohol edge softens and the scent turns round, sweet-ambery and woody.
5. Wear: 1-2 sprays on pulse points. Patch-test first; if oakmoss irritates, halve it to 1 drop. Store upright, away from light and heat; use within 12 months.`;
}

const recipe = buildRecipe();

if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`recipe length ${recipe.length} outside gate 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
// Contract: main.ts writes the 888-character recipe draft from BRIEF.md exactly, no trailing newline, to /output/entry.txt.
