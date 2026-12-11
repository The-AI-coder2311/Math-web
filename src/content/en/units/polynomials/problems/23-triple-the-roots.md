---
order: 23
difficulty: easy
lesson: 03-building-new-polynomials
choices: ["$x^2 + 2x - 45$","$x^2 + 6x - 15$","$3x^2 + 6x - 15$","$x^2 - 6x - 45$","$x^2 + 6x - 45$"]
answer: E
mistakes:
  A: "The sum of the roots triples too, so the x coefficient changes."
  B: "The product of the roots is multiplied by 9, not 3."
  C: "That is 3 times the original polynomial. It has the same roots, not tripled ones."
  D: "Check the sign. The new roots add to 3 × (−2) = −6, so the x coefficient is +6."
verify: "(() => { const s = -2, p = -5; return \"x^2 + \" + (-3 * s) + \"x - \" + (-9 * p); })()"
---

Let $r$ and $s$ be the roots of $x^2 + 2x - 5$. Which polynomial has roots $3r$ and $3s$?

## Hint

Substitute $\frac{x}{3}$ for $x$ and clear the fractions.

## Hint 2

Or use Vieta: the new roots add to $3(r + s)$ and multiply to $9rs$.

## Solution

**Step 1.** The new roots add to $3 \times (-2) = -6$ and multiply to $9 \times (-5) = -45$.

**Step 2.** A quadratic with that sum and product is $x^2 + 6x - 45$.

**Answer: (E) $x^2 + 6x - 45$**
