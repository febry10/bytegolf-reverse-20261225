import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir)[0];
const text = readFileSync(inputDir + "/" + name, "utf8");
const lines = [...text].reverse().join("").split("\n").reverse();
const output = lines.join("\n") + (text.endsWith("\n") || text.length === 0 ? "" : "\n");
writeFileSync(outputDir + "/" + name.slice(0, -3) + ".out", output);
