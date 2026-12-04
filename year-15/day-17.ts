import assert from "node:assert";

import {fetchInput} from "../lib.ts";

const input = await fetchInput(2015, 17);

const LITERS = 150;

function* permuteContainers(liters: number, ...containers: number[]): Generator<number[]> {
  for (const [i, c] of containers.entries()) {
    if (c === liters) {
      yield [c];
    } else {
      for (const permuted of permuteContainers(liters - c, ...containers.slice(i + 1))) {
        yield [c, ...permuted];
      }
    }
  }
}

const lines = input.split("\n");
const combinations = [...permuteContainers(LITERS, ...lines.map(Number))];

const combinationsByLength = Object.groupBy(combinations, c => c.length);
const containerCounts = Object.keys(combinationsByLength).map(Number);

assert.strictEqual(combinations.length, 1304, "Part 1 failed");
assert.strictEqual(combinationsByLength[Math.min(...containerCounts)]?.length, 18, "Part 2 failed");
