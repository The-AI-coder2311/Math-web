---
order: 23
difficulty: medium
from: complex-numbers/02-complex-plane
choices: ["$-8$","$8$","$-8i$","$8i$","$64i$"]
answer: D
mistakes:
  A: "Check the angle: 6 × (−45°) = −270°, which points straight up."
  B: "Check the angle again. The result points along the imaginary axis."
  C: "Check the sign: −270° is the same direction as +90°."
  E: "Check the length: (√2)⁶ = 8, not 64."
verify: "((z) => (Math.round(z[0]) === 0 && Math.round(z[1]) === 8 ? \"8i\" : \"?\"))(cprod(Array(6).fill([1, -1])))"
---

What is $(1 - i)^6$?

## Hint

$(1 - i)^2 = -2i$.

## Hint 2

So $(1 - i)^6 = (-2i)^3$.

## Solution

$(1 - i)^2 = 1 - 2i + i^2 = -2i$. Then $(1 - i)^6 = (-2i)^3 = -8i^3 = 8i$.

**Answer: (D) $8i$**
