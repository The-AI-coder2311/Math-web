---
order: 20
difficulty: medium
lesson: 02-log-rules
choices: ["1","6","9","17","72"]
answer: B
mistakes:
  A: "The bases and numbers don’t match up exactly. Bring the powers down first: 9 = 3² and 8 = 2³."
  C: "That is 3 × 3. The powers are 2 and 3."
  D: "That adds 9 and 8. The logs multiply and cancel."
  E: "That multiplies 9 and 8. Use change of base."
verify: "Math.round(Math.log2(9) * Math.log(8) / Math.log(3))"
---

What is $\log_2 9 \times \log_3 8$?

## Hint

Bring the powers out: $9 = 3^2$ and $8 = 2^3$.

## Hint 2

$\log_2 9 = 2\log_2 3$ and $\log_3 8 = 3\log_3 2$.

## Solution

**Step 1.** $\log_2 9 \times \log_3 8 = 2\log_2 3 \times 3\log_3 2$.

**Step 2.** $\log_2 3 \times \log_3 2 = 1$, so the answer is $2 \times 3 = 6$.

**Answer: (B) 6**
