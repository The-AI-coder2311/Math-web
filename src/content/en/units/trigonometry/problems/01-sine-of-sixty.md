---
order: 1
difficulty: easy
lesson: 01-unit-circle
choices: ["$\\frac{1}{2}$","$\\frac{\\sqrt{2}}{2}$","$\\frac{\\sqrt{3}}{2}$","$1$","$\\sqrt{3}$"]
answer: C
mistakes:
  A: "That is $\\sin 30°$, the short side over the hypotenuse."
  B: "That is $\\sin 45°$."
  D: "That is $\\sin 90°$."
  E: "That is $\\tan 60°$."
verify: "((t) => { const hits = [[\"1/2\", 1 / 2], [\"\\\\frac{\\\\sqrt{2}}{2}\", Math.SQRT2 / 2], [\"\\\\frac{\\\\sqrt{3}}{2}\", Math.sqrt(3) / 2], [\"1\", 1], [\"\\\\sqrt{3}\", Math.sqrt(3)]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.sin(60 * Math.PI / 180))"
---

What is $\sin 60°$?

## Hint

Use the 30°-60°-90° triangle with hypotenuse 1.

## Hint 2

In that triangle, the side across from $60°$ is the longer leg, $\frac{\sqrt{3}}{2}$.

## Solution

**Step 1.** In a 30°-60°-90° triangle with hypotenuse 1, the legs are $\frac{1}{2}$ (across from $30°$) and $\frac{\sqrt{3}}{2}$ (across from $60°$).

**Step 2.** So $\sin 60° = \frac{\sqrt{3}}{2}$.

**Answer: (C) $\frac{\sqrt{3}}{2}$**
