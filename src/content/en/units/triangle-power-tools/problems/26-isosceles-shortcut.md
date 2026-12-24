---
order: 26
difficulty: medium
lesson: 03-stewart-and-medians
choices: ["4", "5", "6", "7", "8"]
answer: D
mistakes:
  A: "That's $BD$, which was given."
  B: "That's $9 - 4$. The formula uses squares."
  C: "That's shorter than the height from $A$, which is $\\sqrt{45}$."
  E: "That's $DC$, which was given."
verify: "Math.round(((x) => Math.sqrt((4 - x) ** 2 + 9 ** 2 - x * x))(((9 ** 2 + 12 ** 2 - 9 ** 2) / (2 * 12))) * 1e6) / 1e6"
---

In triangle $ABC$, $AB = AC = 9$. Point $D$ is on $BC$ with $BD = 4$ and $DC = 8$. What is $AD$?

## Hint

When $AB = AC$, Stewart's Theorem becomes much shorter.

## Hint 2

For $AB = AC$, $AD^2 = AB^2 - BD \cdot DC$.

## Solution

When $AB = AC$, Stewart's Theorem becomes $AD^2 = AB^2 - BD \cdot DC$. So $AD^2 = 81 - 4 \times 8 = 49$, and $AD = 7$.

**Answer: (D) 7**
