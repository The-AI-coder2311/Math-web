---
order: 15
difficulty: medium
lesson: 02-log-rules
choices: ["1","4","27","77","78"]
answer: B
mistakes:
  A: "The chain doesn’t cancel to 1. It collapses to the first base and the last number."
  C: "That is 81 ÷ 3. The chain collapses to log₃ 81."
  D: "That counts the factors. The product of the logs collapses instead."
  E: "That counts the factors. Write each log as a fraction of base-10 logs and cancel."
verify: "Math.round(range(3, 80).reduce((p, k) => p * Math.log(k + 1) / Math.log(k), 1))"
---

What is $\log_3 4 \times \log_4 5 \times \log_5 6 \times \cdots \times \log_{80} 81$?

## Hint

Write each log as $\frac{\log (k + 1)}{\log k}$.

## Hint 2

Everything cancels except $\frac{\log 81}{\log 3}$.

## Solution

**Step 1.** In base-10 logs, the product is $\frac{\log 4}{\log 3} \times \frac{\log 5}{\log 4} \times \cdots \times \frac{\log 81}{\log 80}$.

**Step 2.** Each top cancels the next bottom, leaving $\frac{\log 81}{\log 3} = \log_3 81 = 4$.

**Answer: (B) 4**
