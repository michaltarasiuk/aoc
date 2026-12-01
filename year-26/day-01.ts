import assert from "node:assert"

import {fetchInput} from "../lib.ts"

const input = await fetchInput(2026, 1)

const byFrequency = Map.groupBy(input.split("\n").map(Number), n => n)
  .entries()
  .toArray()
  .sort(([, x], [, y]) => y.length - x.length)
  .map(([n]) => n)

const [a, b, c] = byFrequency
const [d, e, f] = byFrequency.toReversed()

assert.strictEqual(a * b * c, 51261734, "Part 1 failed")
assert.strictEqual(d * e * f, 317759715, "Part 2 failed")
