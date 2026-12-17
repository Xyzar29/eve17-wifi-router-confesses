import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "I die at the finale because the doorbell got a camera, the fridge got a screen, and I, feeding all 47 of them, got buried behind the TV and a name you only say when you're angry.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), confession + "\n", "utf8");
console.log(confession);
