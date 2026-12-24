import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir)[0];
const text = readFileSync(inputDir + "/" + name, "utf8");
const lines = text.split("\n");
if (lines.at(-1) === "") lines.pop();
const output = lines.map(line => [...line].reverse().join("")).join("\n") + (lines.length ? "\n" : "");
writeFileSync(outputDir + "/" + name.slice(0, -3) + ".out", output);
