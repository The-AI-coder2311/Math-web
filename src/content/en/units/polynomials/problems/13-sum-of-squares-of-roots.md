---
order: 13
difficulty: medium
lesson: 02-vieta-any-degree
choices: ["6","14","16","18","22"]
answer: B
mistakes:
  A: "Check the pairwise sum. It is +1, so subtract 2, not 10."
  C: "That is the square of the sum. Subtract twice the pairwise products."
  D: "You added twice the pairwise sum. Subtract it instead."
  E: "Check the formula: (sum)² − 2 × (pairwise)."
verify: "sum(range(-20, 20).filter((x) => x ** 3 - 4 * x ** 2 + x + 6 === 0).map((x) => x * x))"
---

Let $r$, $s$ and $t$ be the roots of $x^3 - 4x^2 + x + 6$. What is $r^2 + s^2 + t^2$?

## Hint

Square the sum of the roots.

## Hint 2

$r^2 + s^2 + t^2 = (r + s + t)^2 - 2(rs + st + tr)$.

## Solution

**Step 1.** By Vieta, $r + s + t = 4$ and $rs + st + tr = 1$.

**Step 2.** $r^2 + s^2 + t^2 = 4^2 - 2 \times 1 = 14$.

**Check:** the roots are 3, 2 and $-1$, and $9 + 4 + 1 = 14$.

**Answer: (B) 14**
