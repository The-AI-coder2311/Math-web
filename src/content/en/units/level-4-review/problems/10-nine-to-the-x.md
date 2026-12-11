---
order: 10
difficulty: medium
from: logarithms/03-log-equations
choices: ["-1","0","$\\frac{1}{2}$","1"]
answer: D
mistakes:
  A: "Check the solutions: 3ˣ = 1 and 3ˣ = 3 give x = 0 and x = 1."
  B: "That is one solution. Add both."
  C: "Convert each value of u back to x before adding."
verify: "sum(range(-10, 10).filter((x) => 9 ** x - 4 * 3 ** x + 3 === 0))"
---

What is the sum of all solutions of $9^x - 4 \cdot 3^x + 3 = 0$?

## Hint

Let $u = 3^x$, so $9^x = u^2$.

## Hint 2

$u^2 - 4u + 3 = 0$ gives $u = 1$ or $u = 3$.

## Solution

With $u = 3^x$: $(u - 1)(u - 3) = 0$. Then $3^x = 1$ gives $x = 0$, and $3^x = 3$ gives $x = 1$. The sum is 1.

**Answer: (D) 1**
