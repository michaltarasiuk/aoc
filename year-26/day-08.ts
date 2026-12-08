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
const start = Number(passwordStart) - 1;
const end = start + Number(passwordLength);

let sequence = seed;
for (let i = 1; sequence.length < end; i++) {
  sequence += [...sequence.slice(i - 1, i - 1 + i)].reverse().join("");
}

const password = sequence.slice(start, end);

assert.strictEqual(password, "dqgcpfcbfqgcbvdq", "Part 1 failed");
