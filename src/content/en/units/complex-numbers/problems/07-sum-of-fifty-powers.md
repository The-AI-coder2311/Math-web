---
order: 7
difficulty: medium
lesson: 01-imaginary-unit
choices: ["$0$","$-1$","$i$","$-1 + i$","$1 + i$"]
answer: D
mistakes:
  A: "The full blocks of four add to 0, but 50 isn’t a multiple of 4. Two terms are left over."
  B: "That is only $i^{50}$. Add $i^{49}$ too."
  C: "That is only $i^{49}$. Add $i^{50} = -1$ too."
  E: "Check $i^{50}$. Its exponent has remainder 2, so it is $-1$."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(range(1, 50).reduce((acc, k) => { const p = cprod(Array(k).fill([0, 1])); return [acc[0] + p[0], acc[1] + p[1]]; }, [0, 0]))"
---

What is $i + i^2 + i^3 + \cdots + i^{50}$?

## Hint

Group the terms in blocks of four. Each block adds to 0.

## Hint 2

The first 48 terms make 12 blocks. The leftovers are $i^{49} + i^{50}$.

## Solution

**Step 1.** Each block $i + i^2 + i^3 + i^4 = 0$, and the first 48 terms make 12 blocks.

**Step 2.** The leftovers are $i^{49} + i^{50} = i + (-1) = -1 + i$.

**Answer: (D) $-1 + i$**
