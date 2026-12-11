---
order: 12
difficulty: easy
lesson: 02-log-rules
choices: ["3","4","5","32","93"]
answer: C
mistakes:
  A: "Check the quotient: 96 ÷ 3 = 32."
  B: "$2^4 = 16$, not 32."
  D: "That is 96 ÷ 3. Take its log."
  E: "That subtracts 3 from 96. The quotient rule divides."
verify: "Math.round(Math.log2(96) - Math.log2(3))"
---

What is $\log_2 96 - \log_2 3$?

## Hint

Use the quotient rule.

## Hint 2

$\log_2 96 - \log_2 3 = \log_2 \frac{96}{3}$.

## Solution

**Step 1.** $\log_2 \frac{96}{3} = \log_2 32$.

**Step 2.** $2^5 = 32$, so the answer is 5.

**Answer: (C) 5**
