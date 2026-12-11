---
order: 18
difficulty: hard
lesson: 02-identities
choices: ["$\\frac{1}{16}$","$\\frac{1}{8}$","$\\frac{1}{4}$","$\\frac{\\sqrt{3}}{8}$","$\\frac{1}{2}$"]
answer: B
mistakes:
  A: "Count the halvings: three uses of the double-angle formula give 1/8."
  C: "That has only two halvings. There are three factors to collapse."
  D: "That would need a $\\sin 60°$ left over. Rewrite each sine as a cosine first."
  E: "That is $\\sin 30°$. Rewrite the product as $\\cos 20°\\cos 40°\\cos 80°$."
verify: "((t) => { const hits = [[\"1/16\", 1 / 16], [\"1/8\", 1 / 8], [\"1/4\", 1 / 4], [\"\\\\frac{\\\\sqrt{3}}{8}\", Math.sqrt(3) / 8], [\"1/2\", 1 / 2]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.sin(10 * Math.PI / 180) * Math.sin(50 * Math.PI / 180) * Math.sin(70 * Math.PI / 180))"
---

What is $\sin 10°\sin 50°\sin 70°$?

## Hint

Rewrite each sine as the cosine of its complement.

## Hint 2

The product is $\cos 80°\cos 40°\cos 20°$. Multiply by $\sin 20°$ and collapse with $\sin 2A = 2\sin A\cos A$.

## Solution

**Step 1.** $\sin 10° = \cos 80°$, $\sin 50° = \cos 40°$, $\sin 70° = \cos 20°$. Call the product $P = \cos 20°\cos 40°\cos 80°$.

**Step 2.** $\sin 20° \cdot P = \frac{1}{2}\sin 40°\cos 40°\cos 80° = \frac{1}{4}\sin 80°\cos 80° = \frac{1}{8}\sin 160°$.

**Step 3.** $\sin 160° = \sin 20°$, so $P = \frac{1}{8}$.

**Answer: (B) $\frac{1}{8}$**
