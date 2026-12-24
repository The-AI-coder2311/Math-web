---
order: 1
difficulty: easy
lesson: 01-mass-points
choices: ["2", "3", "5", "6", "12"]
answer: B
mistakes:
  A: "$8 \\times 2 = 16$, which is less than 24."
  C: "$8 \\times 5 = 40$, which is more than 24."
  D: "That adds the difference of the weights. Balance uses multiplication."
  E: "$8 \\times 12 = 96$, which is much more than 24."
verify: "range(1, 100).find((d) => 8 * d === 6 * 4)"
---

A 6-pound weight sits 4 feet from the balance point of a seesaw. How many feet from the balance point, on the other side, should an 8-pound weight sit to balance it?

## Hint

Weight times distance must match on the two sides.

## Hint 2

The left side is $6 \times 4 = 24$.

## Solution

The two sides balance when $6 \times 4 = 8 \times d$. So $d = 24 \div 8 = 3$ feet.

**Answer: (B) 3**
