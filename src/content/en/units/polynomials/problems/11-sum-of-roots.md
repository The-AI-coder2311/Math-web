---
order: 11
difficulty: easy
lesson: 02-vieta-any-degree
choices: ["-4","-2","2","4","8"]
answer: D
mistakes:
  A: "Check the sign. The sum is minus the second coefficient, divided by the first: −(−8) ÷ 2."
  B: "Check the second coefficient. It is −8, and the sum is 8 ÷ 2."
  C: "Divide −(−8) by the leading coefficient, 2."
  E: "Divide by the leading coefficient, 2."
verify: "Math.round(sum(roots([2, -8, 3, -5]).map((z) => z[0])))"
---

What is the sum of the roots of $2x^3 - 8x^2 + 3x - 5$?

## Hint

With leading coefficient $a$, the roots add to $-\frac{b}{a}$.

## Hint 2

Here $a = 2$ and $b = -8$.

## Solution

**Step 1.** The sum is $-\frac{b}{a} = -\frac{-8}{2}$.

**Step 2.** That is 4.

**Answer: (D) 4**
