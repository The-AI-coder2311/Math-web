---
order: 13
difficulty: medium
from: polynomials/02-vieta-any-degree
choices: ["$\\frac{5}{8}$","$\\frac{3}{4}$","$\\frac{5}{4}$","$\\frac{8}{5}$"]
answer: A
mistakes:
  B: "That uses the sum of the roots on top. The reciprocals add to (pairwise) ÷ (product)."
  C: "Divide both Vieta values by the leading coefficient, 2."
  D: "That is the fraction upside down: product over pairwise."
verify: "toFraction(sum(roots([2, -6, 5, -8]).map((z) => z[0] / (z[0] ** 2 + z[1] ** 2))))"
---

What is the sum of the reciprocals of the roots of $2x^3 - 6x^2 + 5x - 8$?

## Hint

$\frac{1}{r} + \frac{1}{s} + \frac{1}{t} = \frac{rs + st + tr}{rst}$.

## Hint 2

With leading coefficient 2, the pairwise sum is $\frac{5}{2}$ and the product is $\frac{8}{2} = 4$.

## Solution

The pairwise sum is $\frac{5}{2}$ and the product is 4, so the reciprocals add to $\frac{5/2}{4} = \frac{5}{8}$.

**Answer: (A) $\frac{5}{8}$**
