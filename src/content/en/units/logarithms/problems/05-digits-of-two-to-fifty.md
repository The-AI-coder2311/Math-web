---
order: 5
difficulty: medium
lesson: 01-what-is-a-log
choices: ["15","16","17","25","50"]
answer: B
mistakes:
  A: "That is the whole-number part of the log. Add 1 to count digits."
  C: "Check the log: 50 × 0.301 is about 15.05, not 16.05."
  D: "That is half of 50. Use log 2 ≈ 0.301 instead."
  E: "Doubling adds a digit only about 3 times out of 10, not every time."
verify: "String(2n ** 50n).length"
---

How many digits does $2^{50}$ have? Use $\log 2 \approx 0.301$.

## Hint

The number of digits of $N$ is the whole-number part of $\log N$, plus 1.

## Hint 2

$\log 2^{50} = 50 \log 2$.

## Solution

**Step 1.** $\log 2^{50} = 50 \times 0.301 = 15.05$.

**Step 2.** The whole-number part is 15, so $2^{50}$ has 16 digits. It is about $1.1 \times 10^{15}$.

**Answer: (B) 16**
