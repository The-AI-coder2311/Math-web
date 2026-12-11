---
order: 13
difficulty: easy
lesson: 02-log-rules
choices: ["2","4","6","8","16"]
answer: D
mistakes:
  A: "That is $\\log_3 9$. The 4th power multiplies it by 4."
  B: "That is the exponent alone. Multiply it by log₃ 9."
  C: "That adds 2 and 4. The power rule multiplies."
  E: "That is 4 × 4. The log of 9 in base 3 is 2."
verify: "Math.round(Math.log(9 ** 4) / Math.log(3))"
---

What is $\log_3 \left(9^4\right)$?

## Hint

Bring the exponent down with the power rule.

## Hint 2

$\log_3 (9^4) = 4 \log_3 9$.

## Solution

**Step 1.** $\log_3 (9^4) = 4 \log_3 9 = 4 \times 2$.

**Step 2.** That is 8. Check: $9^4 = 3^8$.

**Answer: (D) 8**
