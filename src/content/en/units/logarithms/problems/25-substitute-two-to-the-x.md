---
order: 25
difficulty: medium
lesson: 03-log-equations
choices: ["1","2","3","6","8"]
answer: C
mistakes:
  A: "That is only one solution. Find both and add them."
  B: "That is the other solution alone. Add both."
  D: "That is the sum of the values of 2ˣ. Convert them back to x first."
  E: "That is the product of the values of 2ˣ. Convert back to x."
verify: "sum(range(-10, 10).filter((x) => 4 ** x - 6 * 2 ** x + 8 === 0))"
---

What is the sum of all solutions of $4^x - 6 \cdot 2^x + 8 = 0$?

## Hint

Let $u = 2^x$. Then $4^x = u^2$.

## Hint 2

$u^2 - 6u + 8 = 0$ gives $u = 2$ or $u = 4$.

## Solution

**Step 1.** With $u = 2^x$, the equation is $u^2 - 6u + 8 = (u - 2)(u - 4) = 0$.

**Step 2.** $2^x = 2$ gives $x = 1$, and $2^x = 4$ gives $x = 2$.

**Step 3.** The sum is 3.

**Answer: (C) 3**
