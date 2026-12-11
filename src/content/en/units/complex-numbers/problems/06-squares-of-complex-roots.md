---
order: 6
difficulty: medium
lesson: 01-imaginary-unit
choices: ["-26","-10","10","26","36"]
answer: C
mistakes:
  A: "That is −2 × 13. Add the square of the sum, 36."
  B: "Check the sign: the roots add to −6, and (−6)² = 36."
  D: "That adds 2 × 13. The identity subtracts twice the product."
  E: "That is the square of the sum. Subtract twice the product."
verify: "Math.round(sum(roots([1, 6, 13]).map((z) => cprod([z, z])[0])))"
---

What is the sum of the squares of the two roots of $x^2 + 6x + 13 = 0$?

## Hint

You can use Vieta, even though the roots aren’t real.

## Hint 2

$r^2 + s^2 = (r + s)^2 - 2rs$, with $r + s = -6$ and $rs = 13$.

## Solution

**Step 1.** By Vieta, $r + s = -6$ and $rs = 13$.

**Step 2.** $r^2 + s^2 = 36 - 26 = 10$.

**Check:** the roots are $-3 \pm 2i$. Squaring gives $5 \mp 12i$, and $5 + 5 = 10$.

**Answer: (C) 10**
