import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Act fast — your iceberg filed for downsizing, so this is the last hand-chipped glacier ice on the market — buy it now, or explain to the colony why the neighbours' igloo sparkles and yours doesn't.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
