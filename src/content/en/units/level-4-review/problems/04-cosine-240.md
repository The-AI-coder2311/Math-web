---
order: 4
difficulty: easy
from: trigonometry/01-unit-circle
choices: ["$-\\frac{\\sqrt{3}}{2}$","$-\\frac{1}{2}$","$\\frac{1}{2}$","$\\frac{\\sqrt{3}}{2}$"]
answer: B
mistakes:
  A: "The reference angle is $60°$, so use $\\frac{1}{2}$, not $\\frac{\\sqrt{3}}{2}$."
  C: "Cosine is negative in the third quadrant."
  D: "Check both the reference angle and the sign."
verify: "((t) => { const hits = [[\"-\\\\frac{\\\\sqrt{3}}{2}\", -Math.sqrt(3) / 2], [\"-1/2\", -1 / 2], [\"1/2\", 1 / 2], [\"\\\\frac{\\\\sqrt{3}}{2}\", Math.sqrt(3) / 2]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.cos(240 * Math.PI / 180))"
---

What is $\cos 240°$?

## Hint

$240°$ is $60°$ past $180°$.

## Hint 2

In the third quadrant, cosine is negative.

## Solution

The reference angle is $60°$, and $\cos 60° = \frac{1}{2}$. In the third quadrant cosine is negative, so $\cos 240° = -\frac{1}{2}$.

**Answer: (B) $-\frac{1}{2}$**
