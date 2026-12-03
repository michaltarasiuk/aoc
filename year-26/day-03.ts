import assert from "node:assert"

import {fetchInput, isDefined} from "../lib.ts"

const TREE = "#"

const input = await fetchInput(2026, 3)

const grid = input.split("\n").map(row => [...row])

let squareCount = 0
for (const y of grid.keys()) {
  for (const x of grid[y].keys()) {
    if (grid[y][x] !== TREE) {
      continue
    }

    let size = 1

    while (true) {
      const otherCorners = [
        [x + size, y],
        [x, y + size],
        [x + size, y + size],
      ]

      if (otherCorners.some(([x, y]) => grid[y]?.[x] === undefined)) {
        break
      }
      if (otherCorners.every(([x, y]) => grid[y][x] === TREE)) {
        squareCount++
      }

      size++
    }
  }
}

assert.strictEqual(squareCount, 309, "Part 1 failed")
