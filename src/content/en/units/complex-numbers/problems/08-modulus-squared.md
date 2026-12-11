---
order: 8
difficulty: easy
lesson: 01-imaginary-unit
choices: ["-21","4","21","25","29"]
answer: E
mistakes:
  A: "That uses $i^2 = +1$. The product of conjugates is $a^2 + b^2$."
  B: "That is the real part squared. Add the imaginary part squared too."
  C: "That subtracts 25 from 4 and drops the sign. The product of conjugates adds the squares."
  D: "That is the imaginary part squared. Add the real part squared too."
verify: "cprod([[2, -5], [2, 5]])[0]"
---

If $z = 2 - 5i$, what is $z$ times its conjugate?

## Hint

The conjugate of $2 - 5i$ is $2 + 5i$.

## Hint 2

$(a + bi)(a - bi) = a^2 + b^2$.

## Solution

**Step 1.** $(2 - 5i)(2 + 5i) = 4 - 25i^2$.

**Step 2.** That is $4 + 25 = 29$.

**Answer: (E) 29**
