import assert from "node:assert";

import {fetchInput} from "../lib.ts";

const input = await fetchInput(2026, 3);

interface Point {
  x: number;
  y: number;
}

const TREE = "#";

function square(
  a: Point,
  b: Point = {x: a.x + 1, y: a.y},
  c: Point = {x: a.x, y: a.y + 1},
  d: Point = {x: a.x + 1, y: a.y + 1},
) {
  return {
    points() {
      return [a, b, c, d] as const;
    },
    expand() {
      b.x++;
      c.y++;
      (d.x++, d.y++);
    },
  };
}

const grid = input.split("\n").map(l => [...l]);

let squareCount = 0;

for (const y of grid.keys()) {
  for (const x of grid[y].keys()) {
    if (grid[y][x] !== TREE) continue;

    const base = square({x, y});
    function anyOutside(shape = base) {
      return shape.points().some(({x, y}) => !grid[y]?.[x]);
    }
    function allTrees(shape = base) {
      return shape.points().every(({x, y}) => grid[y][x] === TREE);
    }

    while (true) {
      if (anyOutside()) break;
      if (allTrees()) squareCount++;

      base.expand();
    }
  }
}

assert.strictEqual(squareCount, 309, "Part 1 failed");
