---
order: 12
difficulty: easy
lesson: 02-the-floor-function
choices: ["26", "27", "28", "29", "30"]
answer: C
mistakes:
  A: "$7 \\times 26 = 182$, so more multiples fit."
  B: "$7 \\times 27 = 189$, so one more multiple fits."
  D: "That rounds up, but $7 \\times 29 = 203$ is too big."
  E: "$7 \\times 30 = 210$ is too big."
verify: "range(1, 200).filter((n) => n % 7 === 0).length"
---

How many multiples of 7 are there from 1 to 200, inclusive?

## Hint

The multiples are $7 \times 1, 7 \times 2, 7 \times 3, \ldots$

## Hint 2

Find $\left\lfloor \frac{200}{7} \right\rfloor$.

## Solution

$200 \div 7$ is about 28.57, and the floor is 28. Check: $7 \times 28 = 196$ fits, and $7 \times 29 = 203$ doesn't.

**Answer: (C) 28**
