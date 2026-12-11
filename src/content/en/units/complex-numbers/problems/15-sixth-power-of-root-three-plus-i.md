---
order: 15
difficulty: medium
lesson: 02-complex-plane
choices: ["$-64$","$-32$","$32i$","$64$","$64i$"]
answer: A
mistakes:
  B: "Check the length: |√3 + i| = 2, and 2⁶ = 64."
  C: "Check the length and angle: 2⁶ = 64, and 6 × 30° = 180°."
  D: "Check the angle: 6 × 30° = 180°, which points left."
  E: "Check the angle: 6 × 30° = 180°, not 90°."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod(Array(6).fill([Math.sqrt(3), 1])))"
---

What is $(\sqrt{3} + i)^6$?

## Hint

Find the length and angle of $\sqrt{3} + i$.

## Hint 2

Length $\sqrt{3 + 1} = 2$, angle $30°$.

## Solution

**Step 1.** $\sqrt{3} + i$ has length 2 and angle $30°$.

**Step 2.** The 6th power has length $2^6 = 64$ and angle $180°$, which is $-64$.

**Answer: (A) $-64$**
