---
order: 22
difficulty: easy
lesson: 03-stewart-and-medians
choices: ["5", "8", "12", "13", "18"]
answer: C
mistakes:
  A: "That's half of $BC$."
  B: "That subtracts lengths. The Pythagorean Theorem subtracts squares."
  D: "That's $AB$. The median is shorter."
  E: "That adds lengths. The median can't be longer than $AB$."
verify: "((x) => Math.sqrt((5 - x) ** 2 + 13 ** 2 - x * x))(((13 ** 2 + 10 ** 2 - 13 ** 2) / (2 * 10)))"
---

In triangle $ABC$, $AB = AC = 13$ and $BC = 10$. How long is the median from $A$ to $BC$?

## Hint

In an isosceles triangle, the median from the top is also the height.

## Hint 2

The right triangle has hypotenuse 13 and one leg 5.

## Solution

The median meets $BC$ at its midpoint and at a right angle, because $AB = AC$. So its length is $\sqrt{13^2 - 5^2} = \sqrt{144} = 12$.

**Answer: (C) 12**
