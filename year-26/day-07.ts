import assert from "node:assert";

import {fetchInput, isDefined} from "../lib.ts";

const input = await fetchInput(2026, 7);

interface Point {
  x: number;
  y: number;
}

type Known = Map<string, Point>;
type Resolve = (known: Known) => Point | null;

function resolverFor(rest: string): Resolve {
  let m: RegExpMatchArray | null;
  if ((m = rest.match(/^is at (?<x>[+-]?\d+),(?<y>[+-]?\d+)$/))) {
    const point = {x: Number(m.groups!.x), y: Number(m.groups!.y)};
    return () => point;
  }
  if ((m = rest.match(/^is (?<dx>[+-]?\d+),(?<dy>[+-]?\d+) from (?<from>[A-Z]+)$/))) {
    const dx = Number(m.groups!.dx);
    const dy = Number(m.groups!.dy);
    const from = m.groups!.from;
    return known => {
      const p = known.get(from);
      return isDefined(p) ? {x: p.x + dx, y: p.y + dy} : null;
    };
  }
  if ((m = rest.match(/^is between (?<a>[A-Z]+) and (?<b>[A-Z]+)$/))) {
    const {a, b} = m.groups!;
    return known => {
      const pa = known.get(a);
      const pb = known.get(b);
      return isDefined(pa) && isDefined(pb) ? {x: (pa.x + pb.x) / 2, y: (pa.y + pb.y) / 2} : null;
    };
  }
  throw new Error(`Unknown instruction: ${rest}`);
}

const resolvers = input.split("\n").map(line => {
  const [name, rest] = line.split(/ (.*)/);
  return {name, resolve: resolverFor(rest)};
});

const known: Known = new Map();
const queue = resolvers;
let shovel: Point | undefined;

while (!isDefined(shovel)) {
  const resolver = queue.shift()!;
  const resolved = resolver.resolve(known);
  if (isDefined(resolved)) {
    known.set(resolver.name, resolved);
    if (resolver.name === "SHOVEL") shovel = resolved;
  } else {
    queue.push(resolver);
  }
}

assert.deepStrictEqual(shovel, {x: 15684, y: 14878}, "Part 1 failed");
