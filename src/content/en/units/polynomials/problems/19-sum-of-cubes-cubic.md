---
order: 19
difficulty: hard
lesson: 03-building-new-polynomials
choices: ["8","14","20","26","36"]
answer: C
mistakes:
  A: "That is the sum of the roots cubed, 2³. Cube each root and then add."
  B: "That is the sum of the squares of the roots."
  D: "Check the sign of the root −2. Its cube is −8."
  E: "That adds 8 for the root −2 instead of subtracting it."
verify: "sum(range(-20, 20).filter((x) => x ** 3 - 2 * x ** 2 - 5 * x + 6 === 0).map((x) => x ** 3))"
---

Let $r$, $s$ and $t$ be the roots of $x^3 - 2x^2 - 5x + 6$. What is $r^3 + s^3 + t^3$?

## Hint

Each root satisfies $r^3 = 2r^2 + 5r - 6$. Add these three equations.

## Hint 2

You need $r^2 + s^2 + t^2 = 2^2 - 2 \times (-5) = 14$.

## Solution

**Step 1.** Each root satisfies $r^3 = 2r^2 + 5r - 6$. Adding over the three roots:

$$r^3 + s^3 + t^3 = 2(r^2 + s^2 + t^2) + 5(r + s + t) - 18$$

**Step 2.** By Vieta, $r + s + t = 2$ and $r^2 + s^2 + t^2 = 4 + 10 = 14$.

**Step 3.** So the sum is $28 + 10 - 18 = 20$.

**Check:** the roots are 1, 3 and $-2$, and $1 + 27 - 8 = 20$.

**Answer: (C) 20**
