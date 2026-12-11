---
order: 11
difficulty: medium
from: expected-value/02-states-and-recursion
choices: ["2","3","4","6","8"]
answer: C
mistakes:
  A: "That is the fewest flips possible. On average it takes longer."
  B: "Set up the states again. From \"last was heads,\" you wait 2 more flips for a tails."
  D: "That is the wait for two heads in a row. In HT, a miss keeps your progress."
  E: "That is the wait for three flips like HTT. Here the pattern is only two flips long."
verify: "Math.round(((s) => { for (let t = 0; t < 4000; t++) s = [1 + s[1] / 2 + s[0] / 2, 1 + s[1] / 2]; return s[0]; })([0, 0]))"
---

You flip a fair coin until you see a heads followed immediately by a tails. What is the expected number of flips?

## Hint

Use two states: no progress, and "last flip was heads."

## Hint 2

From "last was heads," a heads keeps you there, so $b = 1 + \frac{1}{2}b$.

## Solution

From "last was heads," $b = 1 + \frac{1}{2}b$, so $b = 2$. From the start, $a = 1 + \frac{1}{2}b + \frac{1}{2}a$, so $a = 2 + b = 4$.

**Answer: (C) 4**
