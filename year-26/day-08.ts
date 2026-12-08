import assert from "node:assert";

import {fetchInput} from "../lib.ts";

const input = await fetchInput(2026, 8);

const [seed, start, length] = input.split("\n").map(l => l.split(": ")[1]);
const from = Number(start) - 1;
const to = from + Number(length);

let word = seed;
for (let i = 1; word.length < to; i++) {
  word += [...word.slice(i - 1, i - 1 + i)].reverse().join("");
}

assert.strictEqual(word.slice(from, to), "dqgcpfcbfqgcbvdq", "Part 1 failed");
c;
