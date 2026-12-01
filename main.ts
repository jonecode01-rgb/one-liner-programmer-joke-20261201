// main.ts — entry program for make.fun's "The One-Liner Room: Funniest Programmer Joke".
//
// The entry is one line of programmer comedy, capped at 140 characters.
// The program writes that line, byte for byte, to /output/entry.txt.
// Writing a fixed string is deterministic, so two runs produce identical files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Production went down at 4:59 on a Friday. The on-call engineer? Me. The root cause? Also me, from March.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`line is ${chars} characters, outside the 1-140 cap`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  console.log(`wrote ${target} (${chars} characters)`);
}

main();
