---
order: 16
difficulty: hard
lesson: 02-vieta-any-degree
choices: ["8","15","22","27"]
answer: A
mistakes:
  B: "That is (sum) × (pairwise). Subtract the product of the roots, 7."
  C: "Check the sign: the product of the roots is +7, so subtract it."
  D: "That is 3³. Write r + s as 3 − t first."
verify: "Math.round(cprod(((z) => [[z[0][0] + z[1][0], z[0][1] + z[1][1]], [z[1][0] + z[2][0], z[1][1] + z[2][1]], [z[2][0] + z[0][0], z[2][1] + z[0][1]]])(roots([1, -3, 5, -7])))[0])"
---

Let $r$, $s$ and $t$ be the roots of $x^3 - 3x^2 + 5x - 7$. What is $(r + s)(s + t)(t + r)$?

## Hint

Since $r + s + t = 3$, you can write $r + s = 3 - t$.

## Hint 2

Then the product is $(3 - t)(3 - r)(3 - s) = P(3)$.

## Solution

**Step 1.** By Vieta, $r + s + t = 3$, so $r + s = 3 - t$, and so on.

**Step 2.** The product is $(3 - r)(3 - s)(3 - t)$, which is $P(3)$ for this monic polynomial.

**Step 3.** $P(3) = 27 - 27 + 15 - 7 = 8$.

**Answer: (A) 8**

## Another way

Expanding gives $(r + s + t)(rs + st + tr) - rst = 3 \times 5 - 7 = 8$.
