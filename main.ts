// The Funniest Gym Excuse
// One line: a smartwatch alibi for skipping the gym today.
import { mkdir, writeFile } from "node:fs/promises";
import * as path from "node:path";

const entryConfig = {
  // The excuse: a wearable's step count does the lying for me.
  excuse:
    "My smartwatch says I hit 12,000 steps today, so I'm skipping the gym \u2014 it counted every trip to the fridge.",
  minChars: 1,
  maxChars: 200,
  fileName: "entry.txt",
};

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return path.join(process.cwd(), "output");
}

function validate(text: string): void {
  // Guard: the gate rejects whitespace-only text, so check the trimmed body.
  // Gate mirror: 1–200 chars, UTF-8, single line — see RULES.txt.
  const trimmed = text.trim();
  if (trimmed.length < entryConfig.minChars) {
    throw new Error("entry is empty");
  }
  if (text.length > entryConfig.maxChars) {
    throw new Error(
      `entry is ${text.length} chars, over the ${entryConfig.maxChars} cap`,
    );
  }
  if (!/[a-z]/i.test(text)) {
    throw new Error("entry has no letters");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

async function emitEntry(): Promise<string> {
  validate(entryConfig.excuse);
  const dir = resolveOutputDir();
  await mkdir(dir, { recursive: true });
  const target = path.join(dir, entryConfig.fileName);
  await writeFile(target, entryConfig.excuse, "utf8");
  return target;
}

const writtenTo = await emitEntry();
console.log(`wrote ${entryConfig.excuse.length} chars to ${writtenTo}`);
