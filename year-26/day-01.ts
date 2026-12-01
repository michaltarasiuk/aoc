import assert from "node:assert"

import {fetchInput} from "../lib.ts"

const input = await fetchInput(2026, 1)

const [[a], [b], [c]] = Map.groupBy(input.split("\n"), l => l)
  .entries()
  .map(([k, v]) => [Number(k), v.length])
  .toArray()
  .sort((a, b) => b[1] - a[1])

assert.strictEqual(a * b * c, 51261734, "Part 1 failed")
