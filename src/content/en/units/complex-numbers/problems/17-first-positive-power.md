---
order: 17
difficulty: hard
lesson: 02-complex-plane
choices: ["2","4","8","12","16"]
answer: C
mistakes:
  A: "$(1 + i)^2 = 2i$, which isn't real."
  B: "$(1 + i)^4 = -4$, which is real but negative."
  D: "That works, but a smaller power works too."
  E: "That works, but it isn’t the smallest."
verify: "range(1, 30).find((n) => { const z = cprod(Array(n).fill([1, 1])); return Math.abs(z[1]) < 1e-9 && z[0] > 0; })"
---

What is the smallest positive integer $n$ for which $(1 + i)^n$ is a positive real number?

## Hint

The angle of $(1 + i)^n$ is $45° \times n$.

## Hint 2

A positive real number has an angle that is a multiple of $360°$.

## Solution

**Step 1.** The angle of $(1 + i)^n$ is $45n$ degrees.

**Step 2.** It is a positive real number when $45n$ is a multiple of 360, so the smallest $n$ is 8. Then $(1 + i)^8 = 16$.

**Answer: (C) 8**
