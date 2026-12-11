---
order: 30
difficulty: medium
lesson: 03-log-equations
choices: ["$\\frac{1}{3}$","$\\frac{2}{3}$","1","$\\frac{4}{3}$","2"]
answer: D
mistakes:
  A: "Check the right side: 125² = 5⁶."
  B: "Check the exponent from 25ˣ⁺¹. It is 2(x + 1) = 2x + 2."
  C: "With x = 1, the left side is 5 × 625 = 5⁵, not 5⁶."
  E: "You may have dropped the +1 in the exponent of 25."
verify: "toFraction(range(1, 3000).map((k) => k / 300).find((x) => Math.abs(x * Math.log(5) + (x + 1) * Math.log(25) - 2 * Math.log(125)) < 1e-9))"
---

Solve $5^x \cdot 25^{x + 1} = 125^2$.

## Hint

Write every number as a power of 5.

## Hint 2

$5^x \cdot 5^{2x + 2} = 5^6$.

## Solution

**Step 1.** $5^x \cdot 5^{2x + 2} = 5^{3x + 2}$ and $125^2 = 5^6$.

**Step 2.** So $3x + 2 = 6$ and $x = \frac{4}{3}$.

**Answer: (D) $\frac{4}{3}$**
