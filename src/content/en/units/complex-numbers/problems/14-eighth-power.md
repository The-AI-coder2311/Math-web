---
order: 14
difficulty: medium
lesson: 02-complex-plane
choices: ["$-16$","$8$","$16$","$16i$","$256$"]
answer: C
mistakes:
  A: "Check the angle: 8 × 45° = 360°, which points along the positive real axis."
  B: "Check the length: (√2)⁸ = 2⁴ = 16."
  D: "Check the angle: 8 × 45° is a full turn, so the result is a positive real number."
  E: "That is 2⁸. The length of 1 + i is √2, not 2."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod(Array(8).fill([1, 1])))"
---

What is $(1 + i)^8$?

## Hint

$1 + i$ has length $\sqrt{2}$ and angle $45°$.

## Hint 2

The 8th power has length $(\sqrt{2})^8$ and angle $8 \times 45°$.

## Solution

**Step 1.** The length is $(\sqrt{2})^8 = 16$ and the angle is $360°$.

**Step 2.** So $(1 + i)^8 = 16$.

**Answer: (C) $16$**

## Another way

$(1 + i)^2 = 2i$, so $(1 + i)^8 = (2i)^4 = 16i^4 = 16$.
