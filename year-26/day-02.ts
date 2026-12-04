import assert from "node:assert";

import {fetchInput} from "../lib.ts";

const [...program] = await fetchInput(2026, 2);

const WAYPOINTS = "roygbv";

function travel(program: string[]) {
  let position = 0;
  let distance = 0;
  for (const instruction of program) {
    do {
      position = (position + 1) % WAYPOINTS.length;
      distance++;
    } while (WAYPOINTS[position] !== instruction);
  }
  return distance;
}

function rearrange(program: string[]) {
  const {r = [], o = [], y = [], g = [], b = [], v = []} = Object.groupBy(program, color => color);
  return [...r, ...v, ...b, ...g, ...y, ...o];
}

assert.strictEqual(travel(program), 3790, "Part 1 failed");
assert.strictEqual(travel(rearrange(program)), 6409, "Part 2 failed");
