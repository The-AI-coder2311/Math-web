---
order: 2
difficulty: easy
lesson: 01-what-is-a-log
choices: ["-8","-4","-3","$-\\frac{1}{3}$","3"]
answer: C
mistakes:
  A: "The answer is an exponent, not the number 8."
  B: "Check the power: 2 to the −4 is 1/16."
  D: "That flips the answer. $2^{-3} = \\frac{1}{8}$, so the log is −3."
  E: "That is $\\log_2 8$. A number between 0 and 1 has a negative log."
verify: "Math.round(Math.log(1 / 8) / Math.log(2))"
---

What is $\log_2 \frac{1}{8}$?

## Hint

Write $\frac{1}{8}$ as a power of 2.

## Hint 2

$\frac{1}{8} = \frac{1}{2^3} = 2^{-3}$.

## Solution

**Step 1.** $\frac{1}{8} = 2^{-3}$.

**Step 2.** So $\log_2 \frac{1}{8} = -3$.

**Answer: (C) -3**
