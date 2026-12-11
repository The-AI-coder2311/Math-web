---
order: 15
difficulty: medium
from: logarithms/02-log-rules
choices: ["-3","1","2","3"]
answer: D
mistakes:
  A: "27 is bigger than 3, so the log is positive."
  B: "The chain doesn’t cancel to 1. It collapses to the first base and the last number."
  C: "$3^2 = 9$, not 27."
verify: "Math.round(Math.log(5) / Math.log(3) * Math.log(7) / Math.log(5) * Math.log(27) / Math.log(7))"
---

What is $\log_3 5 \cdot \log_5 7 \cdot \log_7 27$?

## Hint

Write each log as a fraction of base-10 logs.

## Hint 2

Everything cancels except $\frac{\log 27}{\log 3}$.

## Solution

The product collapses to $\log_3 27 = 3$.

**Answer: (D) 3**
