import assert from "node:assert"

import {fetchInput} from "../lib.ts"

const COLORS = ["r", "o", "y", "g", "b", "v"] as const

const [...program] = await fetchInput(2026, 2)

let index = 0
let distance = 0
for (const instruction of program) {
  do {
    if (!(++index in COLORS)) {
      index = 0
    }
    distance++
  } while (COLORS[index] !== instruction)
}

assert.strictEqual(distance, 0, "Part 1 failed")
