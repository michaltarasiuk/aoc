import assert from "node:assert";

import {fetchInput} from "../lib.ts";

const input = await fetchInput(2026, 1);

const idsByFrequency = Map.groupBy(input.split("\n"), id => Number(id))
  .entries()
  .toArray()
  .sort(([, x], [, y]) => y.length - x.length)
  .map(([id]) => id);

const [a, b, c] = idsByFrequency;
const [d, e, f] = idsByFrequency.slice(-3);

assert.strictEqual(a * b * c, 51261734, "Part 1 failed");
assert.strictEqual(d * e * f, 317759715, "Part 2 failed");
