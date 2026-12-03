// Fridge Raid Breakfast — The $5 Student Recipe
// Writes one complete recipe to /output/entry.txt (1-1000 chars, UTF-8).
// Deterministic: fixed text, no randomness, no clock, no network.
import { mkdirSync, writeFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Sunrise Turkish Eggs — chilli-butter eggs on garlicky yogurt toast
10 minutes · one pan · ~35g protein · about $1.40

Ingredients (1 serving):
- 2 eggs
- 150g Greek yogurt
- 1 small garlic clove, crushed
- 2 slices bread
- 15g butter
- 1 tsp chilli flakes, pinch of salt

Method:
1. Stir the yogurt with the garlic and a pinch of salt; spread thickly on a plate.
2. Toast the bread in the dry pan, 1 minute a side. Set aside.
3. Melt the butter in the same pan, stir in the chilli flakes until brick-red, 30 seconds.
4. Crack in the eggs and fry 2–3 minutes until the whites set and the yolks stay runny — lid on for the last minute if you want the whites fully firm.
5. Slide the eggs onto the yogurt, spoon over the chilli butter, break a yolk and let it run into the yogurt. Scoop with the toast.

Protein: ~35g (yogurt 15g, eggs 12g, bread 8g). Swap: poach the eggs if the kettle is already on.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
// Clear the contents of the output folder only — never delete /output itself.
mkdirSync(outDir, { recursive: true });
for (const f of readdirSync(outDir)) {
  rmSync(join(outDir, f), { recursive: true, force: true });
}
const target = join(outDir, "entry.txt");
writeFileSync(target, RECIPE, "utf8");
const st = statSync(target);
if (st.size === 0) throw new Error("empty entry.txt");
console.log(`wrote entry.txt (${RECIPE.length} chars)`);
