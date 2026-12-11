---
order: 17
difficulty: hard
from: expected-value/03-geometric-probability
choices: ["$\\frac{1}{4}$","$\\frac{1}{2}$","$\\frac{2}{3}$","$\\frac{3}{4}$"]
answer: D
mistakes:
  A: "That is the chance that all pieces are shorter than 1/2. The question asks for the opposite."
  B: "Draw the square: the triangle where no piece is long has area 1/8 out of 1/2."
  C: "Use the triangle rule: no piece is longer than 1/2 with chance 1/4."
verify: "toFraction(1 - (((n) => { let ok = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = (i + 0.5) / n, b = (j + 0.5) / n, x = Math.min(a, b), y = Math.max(a, b); if (x < 0.5 && y - x < 0.5 && 1 - y < 0.5) ok++; } return Math.round((ok / n / n) * 100) / 100; })(400)))"
---

A stick of length 1 is broken at two random points. What is the probability that one of the three pieces is longer than $\frac{1}{2}$?

## Hint

Find the chance that no piece is longer than one half first.

## Hint 2

That is the chance the pieces form a triangle, which is $\frac{1}{4}$.

## Solution

All three pieces are shorter than $\frac{1}{2}$ with probability $\frac{1}{4}$ (the triangle condition). So some piece is longer with probability $1 - \frac{1}{4} = \frac{3}{4}$.

**Answer: (D) $\frac{3}{4}$**
