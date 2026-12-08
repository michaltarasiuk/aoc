import assert from "node:assert";

import {fetchInput} from "../lib.ts";

const input = await fetchInput(2026, 6);

const INNER_LIGHT_WIRES = 4;

const connections = input.split("\n").map(l => l.match(/\d+/g)!.map(Number));

const wires = new Map<number, Set<number>>();

for (const [light, ...lights] of connections) {
  const connected = wires.getOrInsert(light, new Set());
  for (const other of lights) connected.add(other);
  for (const other of lights) wires.getOrInsert(other, new Set()).add(light);
}

let deleted = new Set<number>();

while (wires.size > 1) {
  const nextDeleted = new Set(deleted);
  for (const [light, connected] of wires) {
    for (const other of connected) {
      if (deleted.has(other)) connected.delete(other);
    }
    if (connected.size < INNER_LIGHT_WIRES) {
      wires.delete(light);
      nextDeleted.add(light);
    }
  }
  deleted = nextDeleted;
}

assert.strictEqual(wires.keys().next().value, 943, "Part 1 failed");
