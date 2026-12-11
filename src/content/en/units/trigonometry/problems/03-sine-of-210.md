---
order: 3
difficulty: easy
lesson: 01-unit-circle
choices: ["$-1$","$-\\frac{\\sqrt{3}}{2}$","$-\\frac{1}{2}$","$\\frac{1}{2}$","$\\frac{\\sqrt{3}}{2}$"]
answer: C
mistakes:
  A: "That is $\\sin 270°$."
  B: "The reference angle is 30°, so use the short leg, 1/2."
  D: "Sine is negative in the third quadrant."
  E: "Check both the sign and the reference angle."
verify: "((t) => { const hits = [[\"-1\", -1], [\"-\\\\frac{\\\\sqrt{3}}{2}\", -Math.sqrt(3) / 2], [\"-1/2\", -1 / 2], [\"1/2\", 1 / 2], [\"\\\\frac{\\\\sqrt{3}}{2}\", Math.sqrt(3) / 2]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.sin(210 * Math.PI / 180))"
---

What is $\sin 210°$?

## Hint

$210°$ is $30°$ past $180°$.

## Hint 2

In the third quadrant, both sine and cosine are negative.

## Solution

**Step 1.** The reference angle is $30°$, and $\sin 30° = \frac{1}{2}$.

**Step 2.** In the third quadrant, sine is negative, so $\sin 210° = -\frac{1}{2}$.

**Answer: (C) $-\frac{1}{2}$**
