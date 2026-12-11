---
order: 16
difficulty: hard
from: polynomials/03-building-new-polynomials
choices: ["-10","-2","2","10","26"]
answer: A
mistakes:
  B: "Check the formula: (r + s)³ − 3rs(r + s) = 8 − 18."
  C: "Check the sign: 3rs(r + s) = 18 is subtracted from 8."
  D: "Check the sign of the result. 8 − 18 is negative."
  E: "That adds 3rs(r + s). The identity subtracts it."
verify: "Math.round(sum(roots([1, -2, 3]).map((z) => cprod([z, z, z])[0])))"
---

Let $r$ and $s$ be the roots of $x^2 - 2x + 3 = 0$. What is $r^3 + s^3$?

## Hint

Use $r^3 + s^3 = (r + s)^3 - 3rs(r + s)$. The roots aren't real, but Vieta still works.

## Hint 2

$r + s = 2$ and $rs = 3$.

## Solution

$r^3 + s^3 = 2^3 - 3 \times 3 \times 2 = 8 - 18 = -10$.

**Answer: (A) -10**
