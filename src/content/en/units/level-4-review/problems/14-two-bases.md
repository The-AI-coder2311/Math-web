---
order: 14
difficulty: medium
from: logarithms/02-log-rules
choices: ["8","16","32","64","256"]
answer: B
mistakes:
  A: "Check it: $\\log_4 8 + \\log_{16} 8 = \\frac{3}{2} + \\frac{3}{4}$, not 3."
  C: "Check it: $\\log_4 32 + \\log_{16} 32 = \\frac{5}{2} + \\frac{5}{4}$, not 3."
  D: "That's $4^3$, as if both logs were base 4. A base-16 log is half the base-4 log."
  E: "That makes $\\log_4 x = 4$, so the sum would be $4 + 2 = 6$."
verify: "range(1, 1000).find((x) => Math.abs(Math.log(x) / Math.log(4) + Math.log(x) / Math.log(16) - 3) < 1e-9)"
---

What positive number $x$ satisfies $\log_4 x + \log_{16} x = 3$?

## Hint

Write both logs in the same base. How does a base-16 log compare with a base-4 log?

## Hint 2

Since $16 = 4^2$, $\log_{16} x = \frac{1}{2}\log_4 x$.

## Solution

**Step 1.** Let $L = \log_4 x$. Since $16 = 4^2$, $\log_{16} x = \frac{L}{2}$.

**Step 2.** The equation becomes $L + \frac{L}{2} = 3$, so $\frac{3}{2}L = 3$ and $L = 2$.

**Step 3.** Then $x = 4^2 = 16$. Check: $\log_4 16 + \log_{16} 16 = 2 + 1 = 3$.

**Answer: (B) 16**
