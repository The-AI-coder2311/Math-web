---
order: 13
difficulty: medium
lesson: 02-identities
choices: ["$\\frac{\\sqrt{6} - \\sqrt{2}}{4}$","$\\frac{\\sqrt{2}}{2}$","$\\frac{\\sqrt{3} + 1}{2}$","$\\frac{\\sqrt{6} + \\sqrt{2}}{2}$","$\\frac{\\sqrt{6} + \\sqrt{2}}{4}$"]
answer: E
mistakes:
  A: "That is $\\cos 75°$, or $\\sin 15°$. Check the sign in the sum formula."
  B: "That is $\\sin 45°$. Use the sum formula with $60° + 45°$."
  C: "That is more than 1, and no sine is bigger than 1."
  D: "That is more than 1. Check the denominators: each product has a 2 × 2 = 4 on the bottom."
verify: "((t) => { const hits = [[\"\\\\frac{\\\\sqrt{6} - \\\\sqrt{2}}{4}\", (Math.sqrt(6) - Math.SQRT2) / 4], [\"\\\\frac{\\\\sqrt{2}}{2}\", Math.SQRT2 / 2], [\"\\\\frac{\\\\sqrt{3} + 1}{2}\", (Math.sqrt(3) + 1) / 2], [\"\\\\frac{\\\\sqrt{6} + \\\\sqrt{2}}{2}\", (Math.sqrt(6) + Math.SQRT2) / 2], [\"\\\\frac{\\\\sqrt{6} + \\\\sqrt{2}}{4}\", (Math.sqrt(6) + Math.SQRT2) / 4]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.sin(105 * Math.PI / 180))"
---

What is $\sin 105°$?

## Hint

Write $105° = 60° + 45°$.

## Hint 2

$\sin(A + B) = \sin A\cos B + \cos A\sin B$.

## Solution

**Step 1.** $\sin 105° = \sin 60°\cos 45° + \cos 60°\sin 45°$.

**Step 2.** That is $\frac{\sqrt{3}}{2} \cdot \frac{\sqrt{2}}{2} + \frac{1}{2} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{6} + \sqrt{2}}{4}$, about 0.966.

**Answer: (E) $\frac{\sqrt{6} + \sqrt{2}}{4}$**
