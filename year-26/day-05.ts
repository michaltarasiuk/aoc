import assert from "node:assert";

import {fetchInput} from "../lib.ts";

const input = await fetchInput(2026, 5);

const START_DISPLAY = "0";
const MAX_DIGITS = 4;
const MAX_PRESSES = 3;

function parseButton(button: string): (display: string) => string {
  let m: RegExpMatchArray | null;
  if ((m = button.match(/^\[(?<n>\d+)\]$/))) {
    const n = m.groups!.n;
    return display => String(Number(display + n));
  }
  if ((m = button.match(/^\[\*(?<n>\d+)\]$/))) {
    const n = Number(m.groups!.n);
    return display => String(Number(display) * n);
  }
  if ((m = button.match(/^\[\/(?<n>\d+)\]$/))) {
    const n = Number(m.groups!.n);
    return display => String(Math.floor(Number(display) / n));
  }
  if ((m = button.match(/^\[(?<from>\d+)->(?<to>\d+)\]$/))) {
    const from = m.groups!.from;
    const to = m.groups!.to;
    return display => display.replaceAll(from, to);
  }
  if (button === "[oct]") {
    return display => Number(display).toString(8);
  }
  if (button === "[bksp]") {
    return display => display.slice(0, -1) || START_DISPLAY;
  }
  throw new Error(`Unknown button: ${button}`);
}

function sum(displays: Set<string>) {
  return displays
    .values()
    .map(Number)
    .reduce((a, b) => a + b, 0);
}

const buttons = input.split(" ").map(b => parseButton(b));

const queue = [{display: START_DISPLAY, pressCount: 0}];
const visited = new Set([START_DISPLAY]);
const quickDisplays = new Set([START_DISPLAY]);

while (queue.length > 0) {
  const {display, pressCount} = queue.shift()!;
  for (const press of buttons) {
    const nextDisplay = press(display);
    if (nextDisplay.length > MAX_DIGITS || visited.has(nextDisplay)) continue;

    visited.add(nextDisplay);
    queue.push({display: nextDisplay, pressCount: pressCount + 1});
    if (pressCount < MAX_PRESSES) quickDisplays.add(nextDisplay);
  }
}

assert.strictEqual(sum(quickDisplays), 24359, "Part 1 failed");
assert.strictEqual(sum(visited), 37891524, "Part 2 failed");
