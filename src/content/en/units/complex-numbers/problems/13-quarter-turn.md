---
order: 13
difficulty: easy
lesson: 02-complex-plane
choices: ["$2 - 5i$","$-2 + 5i$","$5 - 2i$","$-5 + 2i$","$-5 - 2i$"]
answer: D
mistakes:
  A: "That is the conjugate, a flip, not a rotation."
  B: "That turns the point halfway around and flips it. Multiply out i(2 + 5i)."
  C: "That rotates clockwise. Multiplying by i turns counterclockwise."
  E: "Check the term $5i \\cdot i = 5i^2 = -5$, and $2 \\cdot i = 2i$."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod([[0, 1], [2, 5]]))"
---

The point $2 + 5i$ is multiplied by $i$. Where does it land?

## Hint

Multiplying by $i$ turns a point a quarter turn counterclockwise.

## Hint 2

$i(2 + 5i) = 2i + 5i^2$.

## Solution

**Step 1.** $i(2 + 5i) = 2i + 5i^2 = -5 + 2i$.

**Check:** the point $(2, 5)$ turned a quarter turn counterclockwise lands at $(-5, 2)$.

**Answer: (D) $-5 + 2i$**
