import assert from "node:assert";

import {fetchInput, frequencies, transpose} from "../lib.ts";

const input = await fetchInput(2021, 3);

function mostCommonBit(bits: string[]) {
  const frequency = frequencies(bits);
  return frequency.get("0")! > frequency.get("1")! ? "0" : "1";
}

function toDecimal(bits: string[]) {
  return Number.parseInt(bits.join(""), 2);
}

const binaryNumbers = input.split("\n").map(l => [...l]);

const gammaRate = transpose(binaryNumbers).map(mostCommonBit);
const epsilonRate = gammaRate.map(bit => (bit === "0" ? "1" : "0"));

const powerConsumption = toDecimal(gammaRate) * toDecimal(epsilonRate);

assert.strictEqual(powerConsumption, 1025636, "Part 1 failed");
