---
order: 1
difficulty: easy
lesson: 01-what-is-a-log
choices: ["2","3","4","16","60"]
answer: B
mistakes:
  A: "$4^2 = 16$, not 64."
  C: "That is the base. The log is the power."
  D: "That is 64 ÷ 4. A log asks for a power, not a quotient."
  E: "That is 64 − 4. Ask: 4 to what power is 64?"
verify: "range(0, 10).find((y) => 4 ** y === 64)"
---

What is $\log_4 64$?

## Hint

Ask: 4 to what power gives 64?

## Hint 2

$4^2 = 16$ and $4^3 = ?$

## Solution

**Step 1.** $\log_4 64$ is the power of 4 that gives 64.

**Step 2.** $4^3 = 64$, so the answer is 3.

**Answer: (B) 3**
