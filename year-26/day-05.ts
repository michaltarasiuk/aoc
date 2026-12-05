import assert from "node:assert";

import {fetchInput} from "../lib";

const input = await fetchInput(2026, 5);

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

const buttons = input
  .trim()
  .split(" ")
  .map(label => ({
    label,
    press: pressFor(label),
  }));

const displayBySequence = new Map<string, string>();

for (const a of buttons) {
  displayBySequence.set(a.label, a.press("0"));
  for (const b of buttons) {
    displayBySequence.set(a.label + b.label, b.press(a.press("0")));
    for (const c of buttons) {
      displayBySequence.set(a.label + b.label + c.label, c.press(b.press(a.press("0"))));
    }
  }
}

const reachable = new Set(displayBySequence.values().map(Number));
const reachableSum = reachable.values().reduce((sum, n) => sum + n, 0);

assert.strictEqual(reachableSum, 24359, "Part 1 failed");
