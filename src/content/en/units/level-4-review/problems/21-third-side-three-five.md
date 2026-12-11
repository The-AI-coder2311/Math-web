---
order: 21
difficulty: medium
from: trigonometry/03-law-of-sines-cosines
choices: ["$4$","$\\sqrt{19}$","$\\sqrt{34}$","$7$"]
answer: B
mistakes:
  A: "Check the arithmetic: 9 + 25 − 15 = 19, not 16."
  C: "That ignores the angle. Subtract 2 × 3 × 5 × 1/2 = 15."
  D: "That adds the 15. For a 60° angle, the cosine is positive, so subtract."
verify: "((t) => { const hits = [[\"4\", 4], [\"\\\\sqrt{19}\", Math.sqrt(19)], [\"\\\\sqrt{34}\", Math.sqrt(34)], [\"7\", 7]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.hypot(5 * Math.cos(Math.PI / 3) - 3, 5 * Math.sin(Math.PI / 3)))"
---

A triangle has sides 3 and 5 with a $60°$ angle between them. How long is the third side?

## Hint

Use $c^2 = a^2 + b^2 - 2ab\cos C$.

## Hint 2

$\cos 60° = \frac{1}{2}$.

## Solution

$c^2 = 9 + 25 - 2 \times 3 \times 5 \times \frac{1}{2} = 34 - 15 = 19$, so $c = \sqrt{19}$.

**Answer: (B) $\sqrt{19}$**
