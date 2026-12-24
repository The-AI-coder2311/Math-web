---
order: 12
difficulty: easy
lesson: 02-ceva-and-menelaus
choices: ["2.5", "5", "6", "7.5", "10"]
answer: E
mistakes:
  A: "That turns $\\frac{CE}{EA}$ upside down."
  B: "That would make $E$ a midpoint. The other two ratios multiply to 2, not 1."
  C: "That's $BD$, which was given."
  D: "The first two ratios multiply to 2, not $\\frac{3}{2}$."
verify: "range(1, 200).map((k) => k / 2).find((x) => 4 * 6 * 5 === 3 * 4 * x)"
---

In triangle $ABC$, points $D$, $E$ and $F$ are on sides $BC$, $CA$ and $AB$, and segments $AD$, $BE$ and $CF$ all pass through one point. The lengths are $AF = 4$, $FB = 3$, $BD = 6$, $DC = 4$ and $CE = 5$. What is $EA$?

## Hint

Go around the triangle: $AF$, $FB$, $BD$, $DC$, $CE$, $EA$.

## Hint 2

$\frac{4}{3} \times \frac{6}{4} = 2$.

## Solution

By Ceva's Theorem, $\frac{4}{3} \cdot \frac{6}{4} \cdot \frac{5}{EA} = 1$. The first two ratios multiply to 2, so $\frac{10}{EA} = 1$ and $EA = 10$.

**Answer: (E) 10**
