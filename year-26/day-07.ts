import assert from "node:assert";

import {assertNever, fetchInput, isDefined} from "../lib.ts";

const input = await fetchInput(2026, 7);

interface Point {
  x: number;
  y: number;
}

type Known = Map<string, Point>;

type Instruction =
  | {type: "at"; x: number; y: number}
  | {type: "from"; from: string; dx: number; dy: number}
  | {type: "between"; a: string; b: string};

function parseInstruction(instruction: string): Instruction {
  let m: RegExpMatchArray | null;
  if ((m = instruction.match(/^is at (?<x>[+-]?\d+),(?<y>[+-]?\d+)$/))) {
    const x = Number(m.groups!.x);
    const y = Number(m.groups!.y);

    return {type: "at", x, y};
  }
  if ((m = instruction.match(/^is (?<dx>[+-]?\d+),(?<dy>[+-]?\d+) from (?<from>[A-Z]+)$/))) {
    const from = m.groups!.from;
    const dx = Number(m.groups!.dx);
    const dy = Number(m.groups!.dy);

    return {type: "from", from, dx, dy};
  }
  if ((m = instruction.match(/^is between (?<a>[A-Z]+) and (?<b>[A-Z]+)$/))) {
    const a = m.groups!.a;
    const b = m.groups!.b;

    return {type: "between", a, b};
  }
  throw new Error(`Unknown instruction: ${instruction}`);
}

function resolve(instruction: Instruction, known: Known): Point | null {
  switch (instruction.type) {
    case "at": {
      return {x: instruction.x, y: instruction.y};
    }
    case "from": {
      const from = known.get(instruction.from);
      if (!isDefined(from)) return null;

      return {x: from.x + instruction.dx, y: from.y + instruction.dy};
    }
    case "between": {
      const a = known.get(instruction.a);
      const b = known.get(instruction.b);
      if (!isDefined(a) || !isDefined(b)) return null;

      return {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2};
    }
    default: {
      assertNever(instruction);
    }
  }
}

function parseRule(rule: string) {
  const [name, instruction] = rule.split(/ (.*)/);
  return {name, instruction: parseInstruction(instruction)};
}

const rules = input.split("\n").map(l => parseRule(l));

const known: Known = new Map();
const queue = [...rules];
let shovel: Point | undefined;

while (!isDefined(shovel)) {
  const rule = queue.shift()!;
  const resolved = resolve(rule.instruction, known);
  if (isDefined(resolved)) {
    known.set(rule.name, resolved);
    if (rule.name === "SHOVEL") shovel = resolved;
  } else {
    queue.push(rule);
  }
}

assert.deepStrictEqual(shovel, {x: 15684, y: 14878}, "Part 1 failed");
