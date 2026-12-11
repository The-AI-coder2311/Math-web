---
order: 24
difficulty: medium
lesson: 03-log-equations
choices: ["-9","-3","3","9","27"]
answer: C
mistakes:
  A: "That solves the quadratic but makes log₃ x undefined. Check each answer."
  B: "Check the factoring: x² + 6x − 27 = (x + 9)(x − 3)."
  D: "That makes x(x + 6) = 135, not 27."
  E: "That treats the equation as x = 3³. Combine the logs first."
verify: "range(1, 100).find((x) => Math.abs(Math.log(x) / Math.log(3) + Math.log(x + 6) / Math.log(3) - 3) < 1e-9)"
---

Solve $\log_3 x + \log_3(x + 6) = 3$.

## Hint

Combine the logs with the product rule.

## Hint 2

$x(x + 6) = 27$. Solve, and check which answers keep the logs defined.

## Solution

**Step 1.** $\log_3\big(x(x + 6)\big) = 3$, so $x^2 + 6x = 27$.

**Step 2.** $x^2 + 6x - 27 = (x + 9)(x - 3) = 0$, so $x = 3$ or $x = -9$.

**Step 3.** $x = -9$ would need $\log_3(-9)$, which doesn't exist. So $x = 3$. Check: $\log_3 3 + \log_3 9 = 1 + 2 = 3$.

**Answer: (C) 3**
