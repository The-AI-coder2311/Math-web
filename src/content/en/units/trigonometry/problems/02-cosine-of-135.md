---
order: 2
difficulty: easy
lesson: 01-unit-circle
choices: ["$-\\frac{\\sqrt{3}}{2}$","$-\\frac{\\sqrt{2}}{2}$","$-\\frac{1}{2}$","$\\frac{1}{2}$","$\\frac{\\sqrt{2}}{2}$"]
answer: B
mistakes:
  A: "The reference angle is 45°, not 30°."
  C: "The reference angle is 45°, not 60°."
  D: "Check both the reference angle and the sign."
  E: "Cosine is negative in the second quadrant."
verify: "((t) => { const hits = [[\"-\\\\frac{\\\\sqrt{3}}{2}\", -Math.sqrt(3) / 2], [\"-\\\\frac{\\\\sqrt{2}}{2}\", -Math.SQRT2 / 2], [\"-1/2\", -1 / 2], [\"1/2\", 1 / 2], [\"\\\\frac{\\\\sqrt{2}}{2}\", Math.SQRT2 / 2]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.cos(135 * Math.PI / 180))"
---

What is $\cos 135°$?

## Hint

Find the reference angle and the quadrant.

## Hint 2

$135°$ is $45°$ short of $180°$, in the second quadrant.

## Solution

**Step 1.** The reference angle is $180° - 135° = 45°$, and $\cos 45° = \frac{\sqrt{2}}{2}$.

**Step 2.** In the second quadrant, cosine is negative. So $\cos 135° = -\frac{\sqrt{2}}{2}$.

**Answer: (B) $-\frac{\sqrt{2}}{2}$**
