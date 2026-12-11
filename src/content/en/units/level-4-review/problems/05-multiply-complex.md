---
order: 5
difficulty: easy
from: complex-numbers/01-imaginary-unit
choices: ["$8 - i$","$4 - i$","$6 - 2i$","$8 + i$","$4 + 7i$"]
answer: A
mistakes:
  B: "That uses $-2i^2 = -2$. Since $i^2 = -1$, it is $+2$."
  C: "That multiplies the real parts and the imaginary parts separately. Expand all four products."
  D: "Check the middle terms: $-4i + 3i = -i$."
  E: "Check the signs of the middle terms: 3i − 4i."
verify: "((z) => z[0] + (z[1] < 0 ? \" - \" : \" + \") + (Math.abs(z[1]) === 1 ? \"\" : Math.abs(z[1])) + \"i\")(cprod([[2, 1], [3, -2]]))"
---

What is $(2 + i)(3 - 2i)$?

## Hint

Expand, then replace $i^2$ with $-1$.

## Hint 2

$6 - 4i + 3i - 2i^2$.

## Solution

$(2 + i)(3 - 2i) = 6 - 4i + 3i - 2i^2 = 6 - i + 2 = 8 - i$.

**Answer: (A) $8 - i$**
