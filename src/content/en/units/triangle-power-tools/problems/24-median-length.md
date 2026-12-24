---
order: 24
difficulty: medium
lesson: 03-stewart-and-medians
choices: ["6", "7", "8", "9", "14"]
answer: B
mistakes:
  A: "The median squared should be 49, but $6^2 = 36$."
  C: "That's the average of $AB$ and $AC$. The median is shorter than that."
  D: "That's $AC$, which was given."
  E: "That's twice the median. The formula gives $4m^2 = 196$."
verify: "Math.round(((x) => Math.sqrt((4 - x) ** 2 + 7 ** 2 - x * x))(((7 ** 2 + 8 ** 2 - 9 ** 2) / (2 * 8))) * 1e6) / 1e6"
---

In triangle $ABC$, $AB = 7$, $AC = 9$ and $BC = 8$. How long is the median from $A$ to $BC$?

## Hint

Use $4m^2 = 2b^2 + 2c^2 - a^2$.

## Hint 2

$4m^2 = 2 \times 81 + 2 \times 49 - 64$.

## Solution

$4m^2 = 2 \times 81 + 2 \times 49 - 64 = 196$. So $m^2 = 49$ and $m = 7$.

**Answer: (B) 7**
