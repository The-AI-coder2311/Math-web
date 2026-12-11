---
order: 3
difficulty: easy
from: logarithms/01-what-is-a-log
choices: ["-3","$\\frac{1}{3}$","3","25"]
answer: C
mistakes:
  A: "The number 125 is bigger than 1, so its log is positive."
  B: "That is $\\log_{125} 5$. Here the base is 5."
  D: "That is 125 ÷ 5. A log asks for a power."
verify: "Math.round(Math.log(125) / Math.log(5))"
---

What is $\log_5 125$?

## Hint

Ask: 5 to what power gives 125?

## Hint 2

$5^2 = 25$ and $5^3 = ?$

## Solution

Since $5^3 = 125$, $\log_5 125 = 3$.

**Answer: (C) 3**
