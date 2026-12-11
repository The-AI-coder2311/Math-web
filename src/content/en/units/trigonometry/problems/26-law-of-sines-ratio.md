---
order: 26
difficulty: medium
lesson: 03-law-of-sines-cosines
choices: ["$2\\sqrt{2}$","$2\\sqrt{6}$","$4\\sqrt{2}$","$4\\sqrt{3}$","$8$"]
answer: C
mistakes:
  A: "That divides the wrong way. The bigger angle has the bigger side."
  B: "That uses $\\sin 60°$. Angle $B$ is $45°$."
  D: "That uses $\\sin 60°$ for angle $B$. It is $45°$."
  E: "That treats sin 45° as 1. It is √2/2."
verify: "((t) => { const hits = [[\"2\\\\sqrt{2}\", 2 * Math.SQRT2], [\"2\\\\sqrt{6}\", 2 * Math.sqrt(6)], [\"4\\\\sqrt{2}\", 4 * Math.SQRT2], [\"4\\\\sqrt{3}\", 4 * Math.sqrt(3)], [\"8\", 8]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(4 * Math.sin(45 * Math.PI / 180) / Math.sin(30 * Math.PI / 180))"
---

In triangle $ABC$, angle $A = 30°$, angle $B = 45°$, and the side across from $A$ has length 4. How long is the side across from $B$?

## Hint

Use $\frac{a}{\sin A} = \frac{b}{\sin B}$.

## Hint 2

$b = \frac{4\sin 45°}{\sin 30°}$.

## Solution

**Step 1.** $b = \frac{4 \times \frac{\sqrt{2}}{2}}{\frac{1}{2}} = 4\sqrt{2}$.

**Check:** the angle at $B$ is bigger than the angle at $A$, and $4\sqrt{2} > 4$, as it should be.

**Answer: (C) $4\sqrt{2}$**
