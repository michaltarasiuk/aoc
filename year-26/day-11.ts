import assert from "node:assert";

import {fetchInput} from "../lib";

const input = await fetchInput(2026, 11);

const operand = String.raw`(?:acc|-?\d+)`;
const expression = String.raw`(?<a>${operand}) (?<sign>[+-]) (?<b>${operand})`;
const condition = String.raw`(?: if acc (?<compare>[<>]) (?<limit>-?\d+))?`;

const instructionRe = new RegExp(`^acc = ${expression}${condition}$`);

const instructions = input.split("\n");

let acc = 2026;
for (const instruction of instructions) {
  const {a, sign, b, compare, limit} = instruction.match(instructionRe)!.groups!;

  if (compare === "<" && acc >= Number(limit)) continue;
  if (compare === ">" && acc <= Number(limit)) continue;

  switch (sign) {
    case "+":
      acc = read(a, acc) + read(b, acc);
      break;
    case "-":
      acc = read(a, acc) - read(b, acc);
      break;
    default:
      throw new Error(`Unknown sign: ${sign}`);
  }
}

function read(text: string, acc: number) {
  return text === "acc" ? acc : Number(text);
}

assert.strictEqual(acc, 74046096, "Part 1 failed");
