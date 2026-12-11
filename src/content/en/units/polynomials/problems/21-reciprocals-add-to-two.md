---
order: 21
difficulty: medium
lesson: 02-vieta-any-degree
choices: ["3","6","11","12","18"]
answer: D
mistakes:
  A: "Check the formula: the reciprocals add to (pairwise) ÷ (product), and the product is 6."
  B: "That makes the reciprocals add to 1."
  C: "That is the value for the polynomial with roots 1, 2 and 3. Here the reciprocals must add to 2."
  E: "That makes the reciprocals add to 3."
verify: "range(1, 30).find((c) => Math.abs(sum(roots([1, -6, c, -6]).map((z) => z[0] / (z[0] ** 2 + z[1] ** 2))) - 2) < 1e-6)"
---

For what value of $c$ do the reciprocals of the roots of $x^3 - 6x^2 + cx - 6$ add to 2?

## Hint

The reciprocals add to $\frac{rs + st + tr}{rst}$.

## Hint 2

By Vieta, the pairwise sum is $c$ and the product is 6.

## Solution

**Step 1.** The reciprocals add to $\frac{c}{6}$.

**Step 2.** Setting $\frac{c}{6} = 2$ gives $c = 12$.

**Answer: (D) 12**
