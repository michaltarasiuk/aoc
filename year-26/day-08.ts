import assert from "node:assert";

import {fetchInput} from "../lib.ts";

const input = await fetchInput(2026, 8);

const {seed, passwordStart, passwordLength} = input.match(
  new RegExp(
    "^Seed: (?<seed>[a-z]+)\\n" +
      "Password start: (?<passwordStart>\\d+)\\n" +
      "Password length: (?<passwordLength>\\d+)$",
  ),
)!.groups!;
const from = Number(passwordStart) - 1;
const to = from + Number(passwordLength);

let sequence = seed;
for (let i = 1; sequence.length < to; i++) {
  sequence += [...sequence.slice(i - 1, i - 1 + i)].reverse().join("");
}

const password = sequence.slice(from, to);

assert.strictEqual(password, "dqgcpfcbfqgcbvdq", "Part 1 failed");
o;
