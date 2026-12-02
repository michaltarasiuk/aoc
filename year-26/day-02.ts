import assert from "node:assert"

import {fetchInput} from "../lib.ts"

const COLORS = "roygbv"

const [...program] = await fetchInput(2026, 2)

function travel(program: string[]) {
  let position = 0
  let distance = 0
  for (const color of program) {
    do {
      position = (position + 1) % COLORS.length
      distance++
    } while (COLORS[position] !== color)
  }
  return distance
}

function rearrange(program: string[]) {
  const {r = [], o = [], y = [], g = [], b = [], v = []} = Object.groupBy(program, color => color)
  return [...r, ...v, ...b, ...g, ...y, ...o]
}

assert.strictEqual(travel(program), 3790, "Part 1 failed")
assert.strictEqual(travel(rearrange(program)), 6409, "Part 2 failed")
