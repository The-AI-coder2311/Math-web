---
order: 3
difficulty: easy
lesson: 01-what-is-a-log
choices: ["$\\frac{2}{3}$","$\\frac{5}{4}$","$\\frac{3}{2}$","2","5"]
answer: C
mistakes:
  A: "That is $\\log_{125} 25$. The base here is 25."
  B: "Write both numbers as powers of 5 and compare the exponents."
  D: "$25^2 = 625$, which is too big."
  E: "That is 125 ÷ 25. A log asks for a power."
verify: "toFraction(Math.log(125) / Math.log(25))"
---

What is $\log_{25} 125$?

## Hint

Write 25 and 125 as powers of 5.

## Hint 2

$25^y = 125$ becomes $5^{2y} = 5^3$.

## Solution

**Step 1.** $25 = 5^2$ and $125 = 5^3$. We need $5^{2y} = 5^3$.

**Step 2.** So $2y = 3$ and $y = \frac{3}{2}$.

**Answer: (C) $\frac{3}{2}$**
