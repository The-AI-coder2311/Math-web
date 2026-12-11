---
order: 4
difficulty: easy
lesson: 01-unit-circle
choices: ["$-\\sqrt{3}$","$-\\frac{\\sqrt{3}}{3}$","$\\frac{\\sqrt{3}}{3}$","$\\sqrt{3}$"]
answer: A
mistakes:
  B: "That is $\\tan(-30°)$. The reference angle for $300°$ is $60°$."
  C: "Check the reference angle and the sign. Tangent is negative in the fourth quadrant."
  D: "Tangent is negative in the fourth quadrant, where sine and cosine have opposite signs."
verify: "((t) => { const hits = [[\"-\\\\sqrt{3}\", -Math.sqrt(3)], [\"-\\\\frac{\\\\sqrt{3}}{3}\", -Math.sqrt(3) / 3], [\"\\\\frac{\\\\sqrt{3}}{3}\", Math.sqrt(3) / 3], [\"\\\\sqrt{3}\", Math.sqrt(3)]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.tan(300 * Math.PI / 180))"
---

What is $\tan 300°$?

## Hint

$300°$ is $60°$ short of $360°$, in the fourth quadrant.

## Hint 2

$\tan 60° = \sqrt{3}$. Which sign does tangent have in the fourth quadrant?

## Solution

**Step 1.** The point for $300°$ is $\left(\frac{1}{2}, -\frac{\sqrt{3}}{2}\right)$.

**Step 2.** $\tan 300° = \frac{-\sqrt{3}/2}{1/2} = -\sqrt{3}$.

**Answer: (A) $-\sqrt{3}$**
