---
order: 23
difficulty: easy
lesson: 03-log-equations
choices: ["$\\frac{1}{5}$","$\\frac{2}{3}$","1","$\\frac{5}{4}$","$\\frac{3}{2}$"]
answer: E
mistakes:
  A: "That is 25 ÷ 125. Write both numbers as powers of 5."
  B: "That solves $125^x = 25$. The base here is 25."
  C: "$25^1 = 25$, not 125."
  D: "Write 25 as 5² and 125 as 5³, then compare exponents."
verify: "toFraction(Math.log(125) / Math.log(25))"
---

Solve $25^x = 125$.

## Hint

Write both sides as powers of 5.

## Hint 2

$5^{2x} = 5^3$.

## Solution

**Step 1.** $5^{2x} = 5^3$, so $2x = 3$.

**Step 2.** So $x = \frac{3}{2}$.

**Answer: (E) $\frac{3}{2}$**
