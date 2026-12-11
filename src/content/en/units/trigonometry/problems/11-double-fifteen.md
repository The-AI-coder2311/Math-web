---
order: 11
difficulty: easy
lesson: 02-identities
choices: ["$\\frac{1}{4}$","$\\frac{1}{2}$","$\\frac{\\sqrt{2}}{2}$","$\\frac{\\sqrt{3}}{2}$","$1$"]
answer: B
mistakes:
  A: "That is $\\sin 15°\\cos 15°$ without the 2."
  C: "That is $\\sin 45°$. Doubling $15°$ gives $30°$."
  D: "That is $\\cos 30°$. The formula $2\\sin A\\cos A$ gives a sine."
  E: "Check the angle: 2 × 15° = 30°."
verify: "((t) => { const hits = [[\"1/4\", 1 / 4], [\"1/2\", 1 / 2], [\"\\\\frac{\\\\sqrt{2}}{2}\", Math.SQRT2 / 2], [\"\\\\frac{\\\\sqrt{3}}{2}\", Math.sqrt(3) / 2], [\"1\", 1]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(2 * Math.sin(15 * Math.PI / 180) * Math.cos(15 * Math.PI / 180))"
---

What is $2\sin 15°\cos 15°$?

## Hint

Use $\sin 2A = 2\sin A\cos A$.

## Hint 2

Here $2A = 30°$.

## Solution

**Step 1.** $2\sin 15°\cos 15° = \sin 30°$.

**Step 2.** $\sin 30° = \frac{1}{2}$.

**Answer: (B) $\frac{1}{2}$**
