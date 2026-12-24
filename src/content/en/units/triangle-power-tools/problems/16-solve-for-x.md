---
order: 16
difficulty: medium
lesson: 02-ceva-and-menelaus
choices: ["2", "3", "5", "6", "10"]
answer: C
mistakes:
  A: "Check: $2 \\times 3 \\times 4 = 24$, but $2 \\times 3 \\times 5 = 30$."
  B: "Check: $3 \\times 3 \\times 4 = 36$, but $2 \\times 4 \\times 5 = 40$."
  D: "That's $DC$, which is $x + 1$."
  E: "You reached $2x = 10$. Divide by 2."
verify: "range(1, 100).find((x) => x * 3 * 4 === 2 * (x + 1) * 5)"
---

In triangle $ABC$, points $D$, $E$ and $F$ are on sides $BC$, $CA$ and $AB$, and segments $AD$, $BE$ and $CF$ all pass through one point. If $AF = x$, $FB = 2$, $BD = 3$, $DC = x + 1$, $CE = 4$ and $EA = 5$, what is $x$?

## Hint

Ceva's Theorem says $AF \cdot BD \cdot CE = FB \cdot DC \cdot EA$.

## Hint 2

$x \cdot 3 \cdot 4 = 2 \cdot (x + 1) \cdot 5$.

## Solution

By Ceva's Theorem, $x \cdot 3 \cdot 4 = 2 \cdot (x + 1) \cdot 5$. So $12x = 10x + 10$, which gives $2x = 10$ and $x = 5$.

**Answer: (C) 5**
