---
order: 20
difficulty: hard
lesson: 02-the-floor-function
choices: ["8", "15", "16", "17", "33"]
answer: C
mistakes:
  A: "Those are the multiples of 12. Test $n = 6$."
  B: "$6 \\times 16 = 96$ also fits."
  D: "$6 \\times 17 = 102$ is too big."
  E: "Those are the multiples of 3. Test $n = 3$: the floors are 1, 1 and 0."
verify: "range(1, 100).filter((n) => Math.floor(n / 2) + Math.floor(n / 3) + Math.floor(n / 6) === n).length"
---

For how many positive integers $n \le 100$ is it true that $\left\lfloor \frac{n}{2} \right\rfloor + \left\lfloor \frac{n}{3} \right\rfloor + \left\lfloor \frac{n}{6} \right\rfloor = n$?

## Hint

What would the sum be without the floors?

## Hint 2

A floor never makes a number bigger. When does it change nothing?

## Solution

Without floors, $\frac{n}{2} + \frac{n}{3} + \frac{n}{6} = n$. Each floor can only lose something, so the sum equals $n$ only if no floor loses anything. That means 2, 3 and 6 all divide $n$, so $n$ is a multiple of 6. There are $\left\lfloor \frac{100}{6} \right\rfloor = 16$ of those.

**Answer: (C) 16**
