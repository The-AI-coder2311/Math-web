---
order: 18
difficulty: medium
lesson: 02-vieta-any-degree
choices: ["-3","-2","2","3","5"]
answer: A
mistakes:
  B: "That is the second coefficient, which goes with the sum."
  C: "That is minus the second coefficient, the sum of the roots."
  D: "For a degree-4 polynomial, the product has a plus sign: it equals the constant term itself."
  E: "That is the x² coefficient, which goes with the pairwise products."
verify: "Math.round(cprod(roots([1, -2, 5, 4, -3]))[0])"
---

What is the product of the four roots of $x^4 - 2x^3 + 5x^2 + 4x - 3$?

## Hint

The signs in Vieta alternate minus, plus, minus, plus. The product of four roots is the fourth one.

## Hint 2

For degree 4 with leading coefficient 1, the product of the roots equals the constant term.

## Solution

**Step 1.** $(x - r_1)(x - r_2)(x - r_3)(x - r_4)$ has constant term $(-1)^4 r_1 r_2 r_3 r_4 = r_1 r_2 r_3 r_4$.

**Step 2.** So the product of the roots is the constant term, $-3$.

**Answer: (A) -3**
