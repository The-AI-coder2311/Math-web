---
order: 12
difficulty: easy
lesson: 02-identities
choices: ["$\\frac{1}{2}$","$\\frac{\\sqrt{2}}{2}$","$\\frac{\\sqrt{3}}{2}$","$1$","$\\sqrt{3}$"]
answer: C
mistakes:
  A: "That is $\\sin 30°$. The expression is $\\cos 30°$."
  B: "Check the angle: 2 × 15° = 30°, not 45°."
  D: "That is $\\cos^2 15° + \\sin^2 15°$. Here they subtract."
  E: "That is $\\tan 60°$."
verify: "((t) => { const hits = [[\"1/2\", 1 / 2], [\"\\\\frac{\\\\sqrt{2}}{2}\", Math.SQRT2 / 2], [\"\\\\frac{\\\\sqrt{3}}{2}\", Math.sqrt(3) / 2], [\"1\", 1], [\"\\\\sqrt{3}\", Math.sqrt(3)]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.cos(15 * Math.PI / 180) ** 2 - Math.sin(15 * Math.PI / 180) ** 2)"
---

What is $\cos^2 15° - \sin^2 15°$?

## Hint

This is one form of $\cos 2A$.

## Hint 2

$\cos^2 A - \sin^2 A = \cos 2A$ with $A = 15°$.

## Solution

**Step 1.** $\cos^2 15° - \sin^2 15° = \cos 30°$.

**Step 2.** $\cos 30° = \frac{\sqrt{3}}{2}$.

**Answer: (C) $\frac{\sqrt{3}}{2}$**
