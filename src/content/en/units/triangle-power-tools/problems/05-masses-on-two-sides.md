---
order: 5
difficulty: medium
lesson: 01-mass-points
choices: ["$\\frac{6}{7}$", "1", "$\\frac{7}{6}$", "$\\frac{4}{3}$", "$\\frac{10}{3}$"]
answer: C
mistakes:
  A: "That's upside down. The longer piece touches the smaller mass."
  B: "The masses at $A$ and $D$ aren't equal."
  D: "That's the ratio of the masses at $B$ and $C$."
  E: "That's $\\frac{CP}{PF}$."
verify: "((A, B, C) => ((at, T, area) => ((t) => toFraction(t / (1 - t)))(T(A, at(B, C, 3 / 7), C, at(A, B, 2 / 5))))((p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])], (p, q, r, s) => ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / ((q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0])), (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2))([1, 6], [0, 0], [7, 0])"
---

In triangle $ABC$, point $D$ is on $BC$ with $BD : DC = 3 : 4$, and point $F$ is on $AB$ with $AF : FB = 2 : 3$. Segments $AD$ and $CF$ cross at $P$. What is $\frac{AP}{PD}$, in lowest terms?

## Hint

Both ratios use the corner $B$, so choose its mass first.

## Hint 2

With 4 at $B$ and 3 at $C$, find the mass at $A$ from $2 \times m = 3 \times 4$.

## Solution

Put 4 at $B$ and 3 at $C$, since $4 \times 3 = 3 \times 4$. For $F$, $2 \times m = 3 \times 4$, so $A$ has mass 6. The mass at $D$ is $4 + 3 = 7$. So $AP : PD = 7 : 6$, and the ratio is $\frac{7}{6}$.

**Answer: (C) $\frac{7}{6}$**
