---
order: 5
difficulty: medium
lesson: 01-imaginary-unit
choices: ["$1 + 3i$","$2 + 3i$","$3 + i$","$3 + 3i$","$4 - 2i$"]
answer: A
mistakes:
  B: "Check the real part: 4 + 2i² = 4 − 2 = 2, and then divide by 2."
  C: "You may have swapped the real and imaginary parts."
  D: "Check the real part. The term 2i × i = 2i² is −2."
  E: "Multiply the top and bottom by 1 + i, the conjugate of the bottom."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(((p, q) => { const d = q[0] ** 2 + q[1] ** 2; return [(p[0] * q[0] + p[1] * q[1]) / d, (p[1] * q[0] - p[0] * q[1]) / d]; })([4, 2], [1, -1]))"
---

What is $\frac{4 + 2i}{1 - i}$?

## Hint

Multiply the top and bottom by the conjugate of the bottom.

## Hint 2

$(1 - i)(1 + i) = 2$, and $(4 + 2i)(1 + i) = 4 + 4i + 2i + 2i^2$.

## Solution

**Step 1.** Multiply top and bottom by $1 + i$. The bottom becomes $1 + 1 = 2$.

**Step 2.** The top is $4 + 6i + 2i^2 = 2 + 6i$.

**Step 3.** $\frac{2 + 6i}{2} = 1 + 3i$. Check: $(1 + 3i)(1 - i) = 1 - i + 3i - 3i^2 = 4 + 2i$.

**Answer: (A) $1 + 3i$**
