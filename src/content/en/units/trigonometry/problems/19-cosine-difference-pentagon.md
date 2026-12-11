---
order: 19
difficulty: hard
lesson: 02-identities
choices: ["$\\frac{1}{4}$","$\\frac{\\sqrt{5} - 1}{4}$","$\\frac{\\sqrt{5}}{4}$","$\\frac{\\sqrt{5} + 1}{4}$","$\\frac{1}{2}$"]
answer: E
mistakes:
  A: "That is the product $\\cos 36°\\cos 72°$, not the difference."
  B: "That is $\\cos 72°$ alone."
  C: "That is half of the sum of the two cosines. Find the difference."
  D: "That is $\\cos 36°$ alone."
verify: "((t) => { const hits = [[\"1/4\", 1 / 4], [\"\\\\frac{\\\\sqrt{5} - 1}{4}\", (Math.sqrt(5) - 1) / 4], [\"\\\\frac{\\\\sqrt{5}}{4}\", Math.sqrt(5) / 4], [\"\\\\frac{\\\\sqrt{5} + 1}{4}\", (Math.sqrt(5) + 1) / 4], [\"1/2\", 1 / 2]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.cos(36 * Math.PI / 180) - Math.cos(72 * Math.PI / 180))"
---

What is $\cos 36° - \cos 72°$?

## Hint

Multiply the difference by the sum $\cos 36° + \cos 72°$.

## Hint 2

Use $\cos^2 A = \frac{1 + \cos 2A}{2}$, and note $\cos 144° = -\cos 36°$.

## Solution

**Step 1.** $(\cos 36° - \cos 72°)(\cos 36° + \cos 72°) = \cos^2 36° - \cos^2 72°$.

**Step 2.** Using $\cos^2 A = \frac{1 + \cos 2A}{2}$: $\cos^2 36° = \frac{1 + \cos 72°}{2}$ and $\cos^2 72° = \frac{1 + \cos 144°}{2} = \frac{1 - \cos 36°}{2}$.

**Step 3.** The difference of squares is $\frac{\cos 72° + \cos 36°}{2}$. Divide both sides by $\cos 36° + \cos 72°$, which isn't 0, to get $\cos 36° - \cos 72° = \frac{1}{2}$.

**Answer: (E) $\frac{1}{2}$**
