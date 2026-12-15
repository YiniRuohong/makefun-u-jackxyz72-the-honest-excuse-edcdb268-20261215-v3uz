import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { sentence } from "./sentence.ts";

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function validate(text: string): void {
  const length = text.length;
  if (length < 1 || length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${length}`);
  }
  if (text !== text.trimEnd()) {
    throw new Error("entry must not have trailing whitespace");
  }
}

mkdirSync(dirname(outputPath), { recursive: true });
validate(sentence);
writeFileSync(outputPath, sentence + "\n", "utf8");

console.log(sentence.length);