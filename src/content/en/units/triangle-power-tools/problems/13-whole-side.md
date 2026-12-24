---
order: 13
difficulty: easy
lesson: 02-ceva-and-menelaus
choices: ["4", "20", "24", "25", "30"]
answer: C
mistakes:
  A: "That's $CE$, which was given."
  B: "That's $EA$. Add $CE$ to get the whole side."
  D: "That's $5 \\times 5$. Find $EA$ first, then add 4."
  E: "$EA$ is $5 \\times 4$. Add 4 to that."
verify: "range(1, 200).find((x) => 5 * 1 * 4 === x) + 4"
---

In triangle $ABC$, points $D$, $E$ and $F$ are on sides $BC$, $CA$ and $AB$, and segments $AD$, $BE$ and $CF$ all pass through one point. If $D$ is the midpoint of $BC$, $\frac{AF}{FB} = 5$ and $CE = 4$, what is $AC$?

## Hint

Since $D$ is a midpoint, $\frac{BD}{DC} = 1$.

## Hint 2

Find $EA$ with Ceva's Theorem. Then add.

## Solution

By Ceva's Theorem, $5 \cdot 1 \cdot \frac{4}{EA} = 1$, so $EA = 20$. Then $AC = 4 + 20 = 24$.

**Answer: (C) 24**
