---
order: 10
difficulty: easy
from: expected-value/03-geometric-probability
choices: ["$\\frac{1}{8}$","$\\frac{1}{4}$","$\\frac{1}{3}$","$\\frac{1}{2}$"]
answer: B
mistakes:
  A: "Check the triangle. Its corners are (0, 0), (1, 0) and (1, 1/2)."
  C: "Draw the line y = x/2. It meets the right edge at height 1/2."
  D: "That is the chance that x is bigger than y. Being bigger than 2y is harder."
verify: "toFraction(sum(range(0, 999).map((i) => Math.min(1, ((i + 0.5) / 1000) / 2))) / 1000)"
---

Two numbers $x$ and $y$ are each chosen at random between 0 and 1. What is the probability that $x > 2y$?

## Hint

Draw the line $y = \frac{x}{2}$ in the unit square and shade below it.

## Hint 2

The shaded part is a triangle with corners $(0, 0)$, $(1, 0)$ and $(1, \frac{1}{2})$.

## Solution

The region $y < \frac{x}{2}$ is a triangle with base 1 and height $\frac{1}{2}$, so its area is $\frac{1}{4}$.

**Answer: (B) $\frac{1}{4}$**
