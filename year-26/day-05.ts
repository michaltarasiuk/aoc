import assert from "node:assert";

import {fetchInput} from "../lib";

const input = await fetchInput(2026, 5);

const MAX_DIGITS = 4;

function pressFor(label: string): (display: string) => string {
  let m: RegExpMatchArray | null;
  if ((m = label.match(/^\[(?<a>\d+)\]$/))) {
    const a = m.groups!.a;
    return display => String(Number(display + a));
  }
  if ((m = label.match(/^\[\*(?<a>\d+)\]$/))) {
    const a = Number(m.groups!.a);
    return display => String(Number(display) * a);
  }
  if ((m = label.match(/^\[\/(?<a>\d+)\]$/))) {
    const a = Number(m.groups!.a);
    return display => String(Math.floor(Number(display) / a));
  }
  if ((m = label.match(/^\[(?<from>\d+)->(?<to>\d+)\]$/))) {
    const {from, to} = m.groups!;
    return display => display.replaceAll(from, to);
  }
  if (label === "[oct]") {
    return display => Number(display).toString(8);
  }
  if (label === "[bksp]") {
    return display => display.slice(0, -1) || "0";
  }
  throw new Error(`Unknown button: ${label}`);
}

function sum(displays: Set<string>) {
  return displays
    .values()
    .map(Number)
    .reduce((sum, n) => sum + n, 0);
}

const buttons = input.split(" ").map(label => ({
  label,
  press: pressFor(label),
}));

let frontier = ["0"];
const reachable = new Set(frontier);
let reachableInThree = new Set<string>();

for (let presses = 1; frontier.length > 0; presses++) {
  const nextFrontier: string[] = [];
  for (const display of frontier) {
    for (const button of buttons) {
      const next = button.press(display);
      if (reachable.has(next) || next.length > MAX_DIGITS) {
        continue;
      }
      nextFrontier.push(next);
      reachable.add(next);
    }
  }
  frontier = nextFrontier;
  if (presses === 3) {
    reachableInThree = new Set(reachable);
  }
}

assert.strictEqual(sum(reachableInThree), 24359, "Part 1 failed");
assert.strictEqual(sum(reachable), 37891524, "Part 2 failed");
