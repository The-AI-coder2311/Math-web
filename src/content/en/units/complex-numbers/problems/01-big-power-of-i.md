---
order: 1
difficulty: easy
lesson: 01-imaginary-unit
choices: ["$1$","$i$","$-1$","$-i$"]
answer: D
mistakes:
  A: "That would need 2027 to be a multiple of 4. Find its remainder."
  B: "That is the answer for a remainder of 1. Divide 2027 by 4 again."
  C: "That is the answer for a remainder of 2."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod(Array(2027).fill([0, 1])))"
---

What is $i^{2027}$?

## Hint

The powers of $i$ repeat every 4 steps: $i, -1, -i, 1$.

## Hint 2

Find the remainder when 2027 is divided by 4.

## Solution

**Step 1.** $2027 = 4 \times 506 + 3$, so $i^{2027} = i^3$.

**Step 2.** $i^3 = -i$.

**Answer: (D) $-i$**
