---
order: 14
difficulty: medium
lesson: 02-vieta-any-degree
choices: ["$-\\frac{2}{3}$","$-\\frac{1}{6}$","$\\frac{1}{6}$","$\\frac{2}{3}$","4"]
answer: B
mistakes:
  A: "Check the numerator. It is the pairwise sum, 1, not the sum of the roots, 4."
  C: "Check the sign of the product. For this cubic it is −6."
  D: "That uses the sum of the roots over the product, with a sign slip. Use the pairwise sum on top."
  E: "That is the sum of the roots, not of their reciprocals."
verify: "toFraction(sum(range(-20, 20).filter((x) => x ** 3 - 4 * x ** 2 + x + 6 === 0).map((x) => 1 / x)))"
---

Let $r$, $s$ and $t$ be the roots of $x^3 - 4x^2 + x + 6$. What is $\frac{1}{r} + \frac{1}{s} + \frac{1}{t}$?

## Hint

Combine the fractions over a common denominator.

## Hint 2

$\frac{1}{r} + \frac{1}{s} + \frac{1}{t} = \frac{rs + st + tr}{rst}$.

## Solution

**Step 1.** By Vieta, $rs + st + tr = 1$ and $rst = -6$.

**Step 2.** So the sum is $\frac{1}{-6} = -\frac{1}{6}$.

**Answer: (B) $-\frac{1}{6}$**
