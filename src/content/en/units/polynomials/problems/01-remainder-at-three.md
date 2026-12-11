---
order: 1
difficulty: easy
lesson: 01-remainder-and-factor
choices: ["5","32","59","86","140"]
answer: B
mistakes:
  A: "That is the constant term. Plug in x = 3 to get the remainder."
  C: "Check the middle term: $2 \\times 3^3 = 54$, not 27."
  D: "You may have dropped the cubic term. Every term counts when you plug in 3."
  E: "That is P(−3). Dividing by x − 3 means plugging in positive 3."
verify: "[1, -2, 0, 0, 5].reduce((acc, c) => acc * 3 + c, 0)"
---

What is the remainder when $x^4 - 2x^3 + 5$ is divided by $x - 3$?

## Hint

Use the Remainder Theorem: the remainder on division by $x - a$ is $P(a)$.

## Hint 2

Plug in $x = 3$.

## Solution

**Step 1.** By the Remainder Theorem, the remainder is $P(3)$.

**Step 2.** $P(3) = 81 - 54 + 5 = 32$.

**Answer: (B) 32**
