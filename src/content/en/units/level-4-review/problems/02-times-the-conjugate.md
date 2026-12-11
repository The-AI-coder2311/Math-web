---
order: 2
difficulty: easy
from: complex-numbers/01-imaginary-unit
choices: ["5","6","9","13","25"]
answer: D
mistakes:
  A: "That treats $(2i)(-2i)$ as $-4$. It's $-4i^2$, and $i^2 = -1$, so you add 4."
  B: "That adds the two 3s. Multiply the two numbers term by term."
  C: "That keeps only $3 \\times 3$. The $(2i)(-2i)$ term counts too."
  E: "That's $(3 + 2)^2$. Multiply $(3 + 2i)(3 - 2i)$ term by term."
verify: "cprod([[3, 2], [3, -2]])[0]"
---

What is $(3 + 2i)(3 - 2i)$?

## Hint

This is a difference of squares: $(a + b)(a - b) = a^2 - b^2$.

## Hint 2

Here $b = 2i$, so $b^2 = 4i^2$. What is $i^2$?

## Solution

$(3 + 2i)(3 - 2i) = 9 - (2i)^2 = 9 - 4i^2$. Since $i^2 = -1$, this is $9 + 4 = 13$.

A number times its conjugate is always a real number: $(a + bi)(a - bi) = a^2 + b^2$.

**Answer: (D) 13**
