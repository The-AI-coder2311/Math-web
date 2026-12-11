---
order: 17
difficulty: medium
lesson: 02-log-rules
choices: ["$\\frac{2}{3}$","1","$\\frac{3}{2}$","2","4"]
answer: D
mistakes:
  A: "Check log₉ 16. It is (4 log 2) ÷ (2 log 3)."
  B: "The bases and numbers don’t swap exactly, so the product isn’t 1."
  C: "Check the powers: 16 = 2⁴ and 9 = 3²."
  E: "You may have forgotten that 9 = 3², which halves the second log."
verify: "Math.round(Math.log(3) / Math.log(2) * Math.log(16) / Math.log(9))"
---

What is $\log_2 3 \times \log_9 16$?

## Hint

Write both logs as fractions of base-10 logs.

## Hint 2

$\log_9 16 = \frac{4 \log 2}{2 \log 3}$.

## Solution

**Step 1.** $\log_2 3 \times \log_9 16 = \frac{\log 3}{\log 2} \times \frac{4\log 2}{2\log 3}$.

**Step 2.** The logs cancel, leaving $\frac{4}{2} = 2$.

**Answer: (D) 2**
