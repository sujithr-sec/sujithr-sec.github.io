---
title: "Logic gates: how a computer decides"
summary: "Computer from Scratch, part 1: three small rules behind every program."
topic: Computing
path: [Computer from Scratch]
order: 1
date: 2026-12-27
draft: true
---

Everything a computer does comes down to signals that are either on or off, written as 1 and 0. A logic gate takes one or more of these signals and gives one answer.

## Three basic gates

- **NOT** flips its input: 1 becomes 0, and 0 becomes 1.
- **AND** gives 1 only when both inputs are 1.
- **OR** gives 1 when at least one input is 1.

| A | B | A AND B | A OR B |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 |

## Made from switches

A gate is built from transistors, which are tiny switches controlled by electricity. Put two switches in a row, and current flows only when both are closed. That is AND. Put them side by side, and either one will do. That is OR.

## One gate to build them all

A **NAND** gate is an AND followed by a NOT. With enough NAND gates you can build every other gate, and so all the logic in a computer.

## From gates to arithmetic

Add two single bits, and there are two things to work out: the sum and the carry. The carry is A AND B. The sum is 1 when exactly one input is 1, which is a gate called XOR. Those two gates together make a *half adder*, the first step towards a machine that can calculate.
