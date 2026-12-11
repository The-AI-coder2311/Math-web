---
order: 3
difficulty: easy
lesson: 01-imaginary-unit
choices: ["$1 + 5i$","$3 - 2i$","$5 + 7i$","$1 + 7i$","$5 + 5i$"]
answer: E
mistakes:
  A: "That treats $-2i^2$ as $-2$. Since $i^2 = -1$, it is $+2$."
  B: "That multiplies the real parts and the imaginary parts separately. Expand all four products."
  C: "Check the middle terms: $-i + 6i = 5i$."
  D: "Check both: the middle terms give $5i$, and $-2i^2 = +2$."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod([[1, 2], [3, -1]]))"
---

What is $(1 + 2i)(3 - i)$?

## Hint

Expand like any two-term product, then replace $i^2$ with $-1$.

## Hint 2

$3 - i + 6i - 2i^2$.

## Solution

**Step 1.** $(1 + 2i)(3 - i) = 3 - i + 6i - 2i^2$.

**Step 2.** $-2i^2 = 2$, so the result is $5 + 5i$.

**Answer: (E) $5 + 5i$**
