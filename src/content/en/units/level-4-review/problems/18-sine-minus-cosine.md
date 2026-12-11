---
order: 18
difficulty: hard
from: trigonometry/02-identities
choices: ["$\\frac{1}{4}$","$\\frac{1}{2}$","$\\frac{3}{4}$","$\\frac{\\sqrt{3}}{2}$"]
answer: C
mistakes:
  A: "That is the square of 1/2. Use 1 − sin 2x = 1/4."
  B: "Square both sides first, and use sin² x + cos² x = 1."
  D: "Squaring gives 1 − 2 sin x cos x = 1/4, so the answer is a fraction without roots."
verify: "((t) => { const hits = [[\"1/4\", 1 / 4], [\"1/2\", 1 / 2], [\"3/4\", 3 / 4], [\"\\\\frac{\\\\sqrt{3}}{2}\", Math.sqrt(3) / 2]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(((x) => Math.sin(2 * x))(Math.asin(1 / (2 * Math.SQRT2)) + Math.PI / 4))"
---

If $\sin x - \cos x = \frac{1}{2}$, what is $\sin 2x$?

## Hint

Square both sides.

## Hint 2

$\sin^2 x - 2\sin x\cos x + \cos^2 x = \frac{1}{4}$.

## Solution

Squaring: $1 - 2\sin x\cos x = \frac{1}{4}$, so $\sin 2x = 2\sin x\cos x = \frac{3}{4}$.

**Answer: (C) $\frac{3}{4}$**
