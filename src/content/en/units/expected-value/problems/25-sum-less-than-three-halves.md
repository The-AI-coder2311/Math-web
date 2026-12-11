---
order: 25
difficulty: medium
lesson: 03-geometric-probability
choices: ["$\\frac{1}{2}$","$\\frac{5}{8}$","$\\frac{3}{4}$","$\\frac{7}{8}$","1"]
answer: D
mistakes:
  A: "That is the chance that the sum is less than 1."
  B: "Draw the line x + y = 3/2. The part above it is a small corner triangle."
  C: "Check the corner triangle. Its legs are 1/2, so its area is 1/8, not 1/4."
  E: "Two numbers near 1 add to almost 2, so the sum can be 3/2 or more."
verify: "toFraction(sum(range(0, 999).map((i) => Math.min(1, Math.max(0, 1.5 - (i + 0.5) / 1000)))) / 1000)"
---

Two numbers $x$ and $y$ are each chosen at random between 0 and 1. What is the probability that $x + y < \frac{3}{2}$?

## Hint

Draw the unit square and the line $x + y = \frac{3}{2}$.

## Hint 2

The line cuts off a corner triangle near $(1, 1)$ with legs of length $\frac{1}{2}$.

## Solution

**Step 1.** The bad region, $x + y \ge \frac{3}{2}$, is the corner triangle with corners $(\frac{1}{2}, 1)$, $(1, 1)$ and $(1, \frac{1}{2})$. Its area is $\frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} = \frac{1}{8}$.

**Step 2.** The good region has area $1 - \frac{1}{8} = \frac{7}{8}$.

**Answer: (D) $\frac{7}{8}$**
