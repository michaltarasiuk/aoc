import assert from "node:assert"

import {fetchInput} from "../lib.ts"

const input = await fetchInput(2026, 1)

const [a, b, c] = Map.groupBy(input.split("\n").map(Number), n => n)
  .entries()
  .toArray()
  .sort(([, x], [, y]) => y.length - x.length)
  .map(([n]) => n)

assert.strictEqual(a! * b! * c!, 51261734, "Part 1 failed")
