---
order: 11
difficulty: easy
lesson: 02-log-rules
choices: ["2","3","4","10","65"]
answer: B
mistakes:
  A: "Check the product: 25 × 40 = 1000, not 100."
  C: "$\\log 1000 = 3$, since $10^3 = 1000$."
  D: "That is the base. Combine the logs and then evaluate."
  E: "That adds 25 and 40. The product rule multiplies them."
verify: "Math.round(Math.log10(25) + Math.log10(40))"
---

What is $\log 25 + \log 40$? (The base is 10.)

## Hint

Use the product rule to combine the logs.

## Hint 2

$\log 25 + \log 40 = \log(25 \times 40)$.

## Solution

**Step 1.** $\log 25 + \log 40 = \log 1000$.

**Step 2.** $10^3 = 1000$, so the answer is 3.

**Answer: (B) 3**
