---
order: 2
difficulty: easy
lesson: 01-remainder-and-factor
choices: ["-31","-7","1","9","17"]
answer: C
mistakes:
  A: "Check the sign of the middle term. $4 \\times (-2)^2$ is positive 16."
  B: "That is the constant term. Plug in x = −2."
  D: "You may have dropped the cubic term. $(-2)^3 = -8$ still counts."
  E: "That is P(2). Dividing by x + 2 means plugging in −2."
verify: "[1, 4, 0, -7].reduce((acc, c) => acc * -2 + c, 0)"
---

What is the remainder when $x^3 + 4x^2 - 7$ is divided by $x + 2$?

## Hint

Write $x + 2$ as $x - (-2)$.

## Hint 2

The remainder is $P(-2)$.

## Solution

**Step 1.** Dividing by $x + 2 = x - (-2)$ leaves remainder $P(-2)$.

**Step 2.** $P(-2) = -8 + 16 - 7 = 1$.

**Answer: (C) 1**
