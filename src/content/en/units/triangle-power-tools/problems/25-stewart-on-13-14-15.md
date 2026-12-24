---
order: 25
difficulty: medium
lesson: 03-stewart-and-medians
choices: ["11", "12", "13", "14", "15"]
answer: C
mistakes:
  A: "That's shorter than the height from $A$, which is 12."
  B: "That's the height from $A$, but $D$ isn't at the foot of the height."
  D: "That's $BC$, which was given."
  E: "That's $AC$, which was given."
verify: "Math.round(((x) => Math.sqrt((10 - x) ** 2 + 13 ** 2 - x * x))(((13 ** 2 + 14 ** 2 - 15 ** 2) / (2 * 14))) * 1e6) / 1e6"
---

In triangle $ABC$, $AB = 13$, $AC = 15$ and $BC = 14$. Point $D$ is on $BC$ with $BD = 10$. What is $AD$?

## Hint

Use Stewart's Theorem with $m = 10$ and $n = 4$.

## Hint 2

$15^2 \times 10 + 13^2 \times 4 = 14(d^2 + 10 \times 4)$.

## Solution

By Stewart's Theorem, $15^2 \times 10 + 13^2 \times 4 = 14(d^2 + 40)$. The left side is $2250 + 676 = 2926$, and $2926 \div 14 = 209$. So $d^2 = 209 - 40 = 169$ and $d = 13$.

**Answer: (C) 13**
