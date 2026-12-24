---
order: 4
difficulty: medium
lesson: 01-absolute-value
choices: ["-14", "-2", "5", "7", "14"]
answer: A
mistakes:
  B: "That's only one of the two solutions."
  C: "That's the sum of the solutions. The question asks for the product."
  D: "That's only one of the two solutions."
  E: "One solution is negative, so the product is negative."
verify: "range(-100, 100).map((k) => k / 2).filter((x) => Math.abs(2 * x - 5) === 9).reduce((a, b) => a * b, 1)"
---

What is the product of all solutions to $|2x - 5| = 9$?

## Hint

The expression inside, $2x - 5$, is either 9 or $-9$.

## Hint 2

Solve $2x - 5 = 9$ and $2x - 5 = -9$.

## Solution

If $2x - 5 = 9$, then $x = 7$. If $2x - 5 = -9$, then $x = -2$. The product is $7 \times (-2) = -14$.

**Answer: (A) -14**
