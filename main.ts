// Midnight pantry rescue: crispy tuna rice from leftovers, one pan, 12 minutes.
// The card is written for a tired cook: exact ratio first, then four steps.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `MIDNIGHT CRISPY TUNA RICE (serves 1, 12 min)
You need: 1 cup leftover cooked rice, 1 small tuna tin (drained), 1 egg, 2 tbsp frozen peas, 1 tbsp soy sauce, 1 tsp sesame oil or butter, chilli flakes, 1 tsp vinegar or lemon juice.
Ratio to remember: 2 parts rice : 1 part tuna : 1 egg.
1. Heat oil/butter in a nonstick pan on medium-high. Press rice flat; leave untouched 4 minutes until the bottom crisps golden.
2. Scatter tuna and peas over the rice. Crack the egg on top, cover 2 minutes so the white sets and yolk stays runny.
3. Drizzle soy sauce around the pan edge (it sizzles and seasons evenly), add chilli and vinegar.
4. Slide onto a plate crispy-side up, break the yolk over everything.
Pro tip: cold, day-old rice crisps best; fresh rice steams. No tuna? Swap in leftover chicken, beans, or a second egg.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
