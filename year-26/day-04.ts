import assert from "node:assert";

import {fetchInput} from "../lib";

const input = await fetchInput(2026, 4);

function slots(barcode: string, count: number) {
  return Map.groupBy(barcode, (_, i) => i % count).values();
}

function fits(barcode: string, count: number) {
  return slots(barcode, count).every(slot => new Set(slot.filter(c => c !== "?")).size <= 1);
}

function fewestInstructions(barcode: string) {
  let count = 1;
  while (!fits(barcode, count)) {
    count++;
  }
  return count;
}

const separateInstructions = input
  .split("\n")
  .map(l => fewestInstructions(l))
  .reduce((a, b) => a + b);

const joinedBarcode = input.replaceAll("\n", "");
const joinedInstructions = fewestInstructions(joinedBarcode);

assert.strictEqual(separateInstructions, 7979, "Part 1 failed");
assert.strictEqual(joinedInstructions, 1724, "Part 2 failed");
