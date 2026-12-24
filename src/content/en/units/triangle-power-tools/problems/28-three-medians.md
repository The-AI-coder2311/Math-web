---
order: 28
difficulty: medium
lesson: 03-stewart-and-medians
choices: ["29", "58", "87", "116", "174"]
answer: C
mistakes:
  A: "The factor is $\\frac{3}{4}$, not $\\frac{1}{4}$."
  B: "The factor is $\\frac{3}{4}$, not $\\frac{1}{2}$."
  D: "That's the sum of the squares of the sides."
  E: "The factor is $\\frac{3}{4}$, not $\\frac{3}{2}$."
verify: "((x) => ((A, B, C) => Math.round(sum([[A, B, C], [B, C, A], [C, A, B]].map(([p, q, r]) => ((q[0] + r[0]) / 2 - p[0]) ** 2 + ((q[1] + r[1]) / 2 - p[1]) ** 2)) * 1e6) / 1e6)([x, Math.sqrt(16 - x * x)], [0, 0], [8, 0]))(2.75)"
---

A triangle has sides of length 4, 6 and 8. What is the sum of the squares of its three medians?

## Hint

Write the median formula three times and add.

## Hint 2

Adding $4m^2 = 2b^2 + 2c^2 - a^2$ for all three medians, each side squared appears with a total of $2 + 2 - 1 = 3$.

## Solution

Add the three median formulas. Each side squared gets $2 + 2 - 1 = 3$, so 4 times the sum of the medians squared is 3 times the sum of the sides squared. The sides give $16 + 36 + 64 = 116$, so the answer is $\frac{3}{4} \times 116 = 87$.

**Answer: (C) 87**
