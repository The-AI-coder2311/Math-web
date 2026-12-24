---
order: 27
difficulty: medium
lesson: 03-stewart-and-medians
choices: ["18", "24", "27", "30", "32.5"]
answer: B
mistakes:
  A: "That's $\\sqrt{12 \\times 27}$. Subtract that product from $20 \\times 45$."
  C: "That's $DC$."
  D: "That's $\\sqrt{20 \\times 45}$. Subtract $BD \\cdot DC$ first."
  E: "That's the average of $AB$ and $AC$."
verify: "Math.round(((x) => Math.sqrt((12 - x) ** 2 + 20 ** 2 - x * x))(((20 ** 2 + 39 ** 2 - 45 ** 2) / (2 * 39))) * 1e6) / 1e6"
---

In triangle $ABC$, $AB = 20$, $AC = 45$ and $BC = 39$. The bisector of angle $A$ meets $BC$ at $D$. What is $AD$?

## Hint

First find $BD$ and $DC$. Then use $AD^2 = AB \cdot AC - BD \cdot DC$.

## Hint 2

$BD : DC = 20 : 45 = 4 : 9$, which makes 13 parts in 39.

## Solution

$BD : DC = 20 : 45 = 4 : 9$, and the 13 parts make 39, so $BD = 12$ and $DC = 27$. Then $AD^2 = 20 \times 45 - 12 \times 27 = 576$, so $AD = 24$.

**Answer: (B) 24**
