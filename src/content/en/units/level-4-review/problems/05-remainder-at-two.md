---
order: 5
difficulty: easy
from: polynomials/01-remainder-and-factor
choices: ["3","7","11","19"]
answer: C
mistakes:
  A: "That is P(−2). Dividing by x − 2 means plugging in 2."
  B: "That is the constant term. Plug in x = 2."
  D: "Check the sign of the middle term: $-2 \\times 2 = -4$."
verify: "[1, 0, -2, 7].reduce((acc, c) => acc * 2 + c, 0)"
---

What is the remainder when $x^3 - 2x + 7$ is divided by $x - 2$?

## Hint

Use the Remainder Theorem.

## Hint 2

Plug in $x = 2$.

## Solution

The remainder is $P(2) = 8 - 4 + 7 = 11$.

**Answer: (C) 11**
