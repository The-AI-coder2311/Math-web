---
order: 19
difficulty: medium
from: trigonometry/02-identities
choices: ["$\\frac{1}{8}$","$\\frac{\\sqrt{3}}{8}$","$\\frac{1}{2}$","$\\frac{1}{4}$"]
answer: D
mistakes:
  A: "Check the double angle: sin 150° = 1/2, so the product is half of that."
  B: "That uses $\\sin 150° = \\frac{\\sqrt{3}}{2}$. It is $\\frac{1}{2}$."
  C: "That is $\\sin 150°$ alone. The product is half of it."
verify: "((t) => { const hits = [[\"1/8\", 1 / 8], [\"\\\\frac{\\\\sqrt{3}}{8}\", Math.sqrt(3) / 8], [\"1/2\", 1 / 2], [\"1/4\", 1 / 4]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.sin(75 * Math.PI / 180) * Math.cos(75 * Math.PI / 180))"
---

What is $\sin 75° \cos 75°$?

## Hint

$\sin A \cos A = \frac{1}{2}\sin 2A$.

## Hint 2

$2A = 150°$.

## Solution

$\sin 75° \cos 75° = \frac{1}{2}\sin 150° = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$.

**Answer: (D) $\frac{1}{4}$**
