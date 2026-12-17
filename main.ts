import { mkdirSync, writeFileSync } from "node:fs";

// Cold brew concentrate, tuned to the 180-character cap: exact weights and
// ratio (100g : 800g = 1:8), a sea-salt grind cue, a 16h steep at 20C, a
// 1:1 dilution, and the anti-bitterness secret (never squeeze the grounds).
const recipe =
  "100g coarse, sea-salt-size coffee + 800g water (1:8) in 1L jar; stir till wet, cover, steep 16h at 20°C. Filter; never squeeze grounds (bitterness!). Serve 1:1 with cold water.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe);
