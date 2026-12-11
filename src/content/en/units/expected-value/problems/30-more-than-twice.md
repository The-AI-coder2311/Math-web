---
order: 30
difficulty: medium
lesson: 03-geometric-probability
choices: ["$\\frac{1}{4}$","$\\frac{1}{3}$","$\\frac{3}{8}$","$\\frac{1}{2}$","$\\frac{2}{3}$"]
answer: A
mistakes:
  B: "Draw the line y = 2x. It meets the top of the square at x = 1/2, not 2/3."
  C: "Check the triangle. Its corners are (0, 0), (0, 1) and (1/2, 1)."
  D: "That is the chance that y is bigger than x. Being bigger than 2x is harder."
  E: "Check where the line y = 2x meets the top edge of the square. It is at x = 1/2."
verify: "toFraction(sum(range(0, 999).map((i) => Math.max(0, 1 - 2 * (i + 0.5) / 1000))) / 1000)"
---

Two numbers $x$ and $y$ are each chosen at random between 0 and 1. What is the probability that $y$ is more than twice $x$?

## Hint

Draw the line $y = 2x$ in the unit square and shade the part above it.

## Hint 2

The shaded part is a triangle with corners $(0, 0)$, $(0, 1)$ and $(\frac{1}{2}, 1)$.

## Solution

**Step 1.** The line $y = 2x$ goes from $(0, 0)$ to $(\frac{1}{2}, 1)$. Above it is a triangle with a base of $\frac{1}{2}$ along the top edge and a height of 1.

**Step 2.** Its area is $\frac{1}{2} \times \frac{1}{2} \times 1 = \frac{1}{4}$.

**Answer: (A) $\frac{1}{4}$**
