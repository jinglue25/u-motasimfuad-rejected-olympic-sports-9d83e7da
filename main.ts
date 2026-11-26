import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = "Competitive napping was rejected after all three finalists slept through the medal ceremony and the gold is still up there snoring.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputFile = `${outputDirectory}/entry.txt`;

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputFile, `${line}\n`, "utf8");

const characterCount = readFileSync(outputFile, "utf8").trim().length;
if (characterCount === 0 || characterCount > 200) {
  throw new Error(`Competition gate failed in ${import.meta.url}: entry must contain 1–200 trimmed characters; received ${characterCount}.`);
}
