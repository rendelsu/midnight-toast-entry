import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });

const entry = `Midnight Miso-Honey Toast
1 slice sourdough, 1 tbsp butter, 1 tsp white miso, 1 tsp honey, pinch chili flakes.
1. Toast bread 2-3 min until crisp and golden.
2. Melt butter 1-2 min until nutty and light brown; whisk in miso and honey.
3. Spread over hot toast. Sprinkle chili flakes.
4. Eat now: crisp, salty-sweet, warm, with a gentle midnight kick.
`;

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);
