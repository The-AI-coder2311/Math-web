---
order: 12
difficulty: easy
lesson: 02-vieta-any-degree
choices: ["-12","-5","2","5","12"]
answer: E
mistakes:
  A: "For a cubic, the product of the roots is minus the constant term."
  B: "That is the second coefficient, which goes with the sum of the roots."
  C: "That is minus the x coefficient. Use the constant term."
  D: "That is the second coefficient. The product comes from the constant term."
verify: "Math.round(cprod(roots([1, 5, -2, -12]))[0])"
---

What is the product of the roots of $x^3 + 5x^2 - 2x - 12$?

## Hint

For a cubic with leading coefficient 1, the signs in Vieta go minus, plus, minus.

## Hint 2

The product of the roots is $-d$, where $d$ is the constant term.

## Solution

**Step 1.** For $x^3 + bx^2 + cx + d$, the product of the roots is $-d$.

**Step 2.** Here $d = -12$, so the product is 12.

**Answer: (E) 12**
