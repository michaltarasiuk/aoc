import assert from "node:assert";

import {fetchInput, raise} from "../lib.ts";

const input = await fetchInput(2018, 7);

function parseStep(step: string) {
  const stepRe = /^Step (\w) must be finished before step (\w) can begin.$/;
  const [, before, after] = stepRe.exec(step) ?? raise("Invalid step");

  return {before, after};
}

const steps = input
  .split("\n")
  .map(parseStep)
  .reduce<Map<string, Set<string>>>((acc, {before, after}) => {
    acc.getOrInsertComputed(before, () => new Set());
    acc.getOrInsertComputed(after, () => new Set()).add(before);
    return acc;
  }, new Map());

const order: string[] = [];
while (steps.size > 0) {
  const [step] = steps
    .keys()
    .filter(k => steps.get(k)?.isSubsetOf(new Set(order)))
    .toArray()
    .sort();

  steps.delete(step);
  order.push(step);
}

assert.strictEqual(order.join(""), "JDEKPFABTUHOQSXVYMLZCNIGRW", "Part 1 failed");
