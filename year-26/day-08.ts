import assert from "node:assert";

import {fetchInput} from "../lib.ts";

const input = await fetchInput(2026, 8);

const [seed, ...parameters] = input.split("\n").map(line => line.split(": ")[1]);
const [passwordStart, passwordLength] = parameters.map(Number);
const passwordIndex = passwordStart - 1;

let letters = seed;
for (let step = 1; letters.length < passwordIndex + passwordLength; step++) {
  letters += [...letters.slice(step - 1, step - 1 + step)].reverse().join("");
}

const password = letters.slice(passwordIndex, passwordIndex + passwordLength);

assert.strictEqual(password, "dqgcpfcbfqgcbvdq", "Part 1 failed");
