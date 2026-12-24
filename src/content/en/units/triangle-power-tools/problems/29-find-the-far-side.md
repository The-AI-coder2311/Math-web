---
order: 29
difficulty: hard
lesson: 03-stewart-and-medians
choices: ["16", "17", "19", "21", "26"]
answer: C
mistakes:
  A: "That's $DC - AD$. A triangle that flat has no area."
  B: "That's $BC - AB$. A triangle that flat has no area."
  D: "That's $DC$, which was given."
  E: "That's $AD + DC$. A triangle that flat has no area."
verify: "((x) => Math.round(Math.sqrt((24 - x) ** 2 + 49 - x * x) * 1e6) / 1e6)((49 - 25 + 9) / 6)"
---

In triangle $ABC$, point $D$ is on $BC$ with $BD = 3$ and $DC = 21$. If $AB = 7$ and $AD = 5$, what is $AC$?

## Hint

In Stewart's Theorem, $AC$ is the only unknown.

## Hint 2

$b^2 \times 3 + 7^2 \times 21 = 24(5^2 + 3 \times 21)$.

## Solution

Let $b = AC$. By Stewart's Theorem, $3b^2 + 49 \times 21 = 24(25 + 63)$. The right side is $24 \times 88 = 2112$, and $49 \times 21 = 1029$. So $3b^2 = 1083$, $b^2 = 361$ and $b = 19$.

**Answer: (C) 19**
