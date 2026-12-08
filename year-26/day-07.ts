import assert from "node:assert";

import {fetchInput, isDefined} from "../lib.ts";

const input = await fetchInput(2026, 7);

interface Point {
  x: number;
  y: number;
}

type Known = Map<string, Point>;
type Resolve = (known: Known) => Point | null;

function parseInstruction(instruction: string): Resolve {
  let m: RegExpMatchArray | null;
  if ((m = instruction.match(/^is at (?<x>[+-]?\d+),(?<y>[+-]?\d+)$/))) {
    const point = {x: Number(m.groups!.x), y: Number(m.groups!.y)};
    return () => point;
  }
  if ((m = instruction.match(/^is (?<dx>[+-]?\d+),(?<dy>[+-]?\d+) from (?<from>[A-Z]+)$/))) {
    const dx = Number(m.groups!.dx);
    const dy = Number(m.groups!.dy);
    const from = m.groups!.from;
    return known => {
      const point = known.get(from);
      return isDefined(point) ? {x: point.x + dx, y: point.y + dy} : null;
    };
  }
  if ((m = instruction.match(/^is between (?<a>[A-Z]+) and (?<b>[A-Z]+)$/))) {
    const {a, b} = m.groups!;
    return known => {
      const pointA = known.get(a);
      const pointB = known.get(b);
      return isDefined(pointA) && isDefined(pointB)
        ? {x: (pointA.x + pointB.x) / 2, y: (pointA.y + pointB.y) / 2}
        : null;
    };
  }
  throw new Error(`Unknown instruction: ${instruction}`);
}

const rules = input.split("\n").map(l => {
  const [name, instruction] = l.split(/ (.*)/);
  return {name, resolve: parseInstruction(instruction)};
});

const known: Known = new Map();
const queue = [...rules];
let shovel: Point | undefined;

while (!isDefined(shovel)) {
  const rule = queue.shift()!;
  const resolved = rule.resolve(known);
  if (isDefined(resolved)) {
    known.set(rule.name, resolved);
    if (rule.name === "SHOVEL") shovel = resolved;
  } else {
    queue.push(rule);
  }
}

assert.deepStrictEqual(shovel, {x: 15684, y: 14878}, "Part 1 failed");
