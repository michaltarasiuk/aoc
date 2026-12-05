import assert from "node:assert";

import {fetchInput} from "../lib.ts";

const input = await fetchInput(2026, 3);

interface Point {
  x: number;
  y: number;
}

interface Square {
  points(): readonly [Point, Point, Point, Point];
  copy(): Square;
  rotate(): void;
  expand(): void;
  toString(): string;
}

const TREE = "#";

function square(
  a: Point,
  b: Point = {x: a.x + 1, y: a.y},
  c: Point = {x: a.x, y: a.y + 1},
  d: Point = {x: a.x + 1, y: a.y + 1},
): Square {
  return {
    points() {
      return [a, b, c, d] as const;
    },
    copy() {
      return square({...a}, {...b}, {...c}, {...d});
    },
    rotate() {
      (b.x--, b.y++);
      (c.x--, c.y--);
      d.x -= 2;
    },
    expand() {
      b.x++;
      c.y++;
      (d.x++, d.y++);
    },
    toString() {
      return this.points()
        .map(({x, y}) => `${x},${y}`)
        .sort()
        .join(";");
    },
  };
}

function size(grid: string[][]) {
  return {height: grid.length, width: grid[0].length};
}

function inBounds(grid: string[][], s: Square) {
  const {height, width} = size(grid);
  return s.points().every(({x, y}) => (y >= 0 && y < height) || (x >= 0 && x < width));
}

function allTrees(grid: string[][], s: Square) {
  return s.points().every(({x, y}) => grid[y]?.[x] === TREE);
}

const grid = input.split("\n").map(l => [...l]);

const alignedSquares = new Set<string>();
const anySquares = new Set<string>();

for (const y of grid.keys()) {
  for (const x of grid[y].keys()) {
    if (grid[y][x] !== TREE) continue;

    const s = square({x, y});
    while (inBounds(grid, s)) {
      if (allTrees(grid, s)) alignedSquares.add(String(s));

      const r = s.copy();
      while (inBounds(grid, r)) {
        if (allTrees(grid, r)) anySquares.add(String(r));
        r.rotate();
      }

      s.expand();
    }
  }
}

assert.strictEqual(alignedSquares.size, 309, "Part 1 failed");
assert.strictEqual(anySquares.size, 1321, "Part 2 failed");
