---
order: 18
difficulty: hard
lesson: 02-complex-plane
choices: ["$-4$","$4$","$-4i$","$4i$","$32i$"]
answer: B
mistakes:
  A: "Check the angle: 450° − (−270°) = 720°, a whole number of turns."
  C: "Check the angle of 1 − i. It is −45°, so dividing adds 6 × 45°."
  D: "Check the angle again: dividing subtracts angles, and the result is a multiple of 360°."
  E: "That is only the top. Divide by the bottom, whose length is 8."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(((p, q) => { const d = q[0] ** 2 + q[1] ** 2; return [(p[0] * q[0] + p[1] * q[1]) / d, (p[1] * q[0] - p[0] * q[1]) / d]; })(cprod(Array(10).fill([1, 1])), cprod(Array(6).fill([1, -1]))))"
---

What is $\frac{(1 + i)^{10}}{(1 - i)^6}$?

## Hint

Dividing divides the lengths and subtracts the angles.

## Hint 2

$1 + i$ has angle $45°$ and $1 - i$ has angle $-45°$. Both have length $\sqrt{2}$.

## Solution

**Step 1.** Lengths: $\frac{(\sqrt{2})^{10}}{(\sqrt{2})^6} = (\sqrt{2})^4 = 4$.

**Step 2.** Angles: $10 \times 45° - 6 \times (-45°) = 720°$, a whole number of turns.

**Step 3.** So the result is 4.

**Answer: (B) $4$**
