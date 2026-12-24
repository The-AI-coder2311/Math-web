---
order: 8
difficulty: medium
lesson: 01-mass-points
choices: ["4", "5", "10", "15", "20"]
answer: B
mistakes:
  A: "$PD$ is $\\frac{1}{4}$ of $AD$, not $\\frac{1}{5}$."
  C: "$PD$ is $\\frac{1}{4}$ of $AD$, not $\\frac{1}{2}$."
  D: "That's the area of triangle $ABP$."
  E: "That's the area of triangle $ABD$."
verify: "((A, B, C) => ((at, T, area) => ((D, E) => Math.round(60 * area(B, D, at(A, D, T(A, D, B, E))) / area(A, B, C) * 1e6) / 1e6)(at(B, C, 1 / 3), at(A, C, 1 / 2)))((p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])], (p, q, r, s) => ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / ((q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0])), (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2))([1, 6], [0, 0], [7, 0])"
---

In triangle $ABC$, point $D$ is on side $BC$ and point $E$ is on side $AC$. The ratio $BD : DC$ is $1 : 2$, and $E$ is the midpoint of $AC$. Segments $AD$ and $BE$ cross at $P$. The area of triangle $ABC$ is 60. What is the area of triangle $BPD$?

## Hint

First find $AP : PD$ with masses. Then compare areas that share a height.

## Hint 2

Triangle $ABD$ is $\frac{1}{3}$ of the whole triangle, and $AP : PD = 3 : 1$.

## Solution

Triangle $ABD$ has $\frac{1}{3}$ of the base $BC$, so its area is 20. With 2 at $B$, 1 at $C$ and 1 at $A$, the mass at $D$ is 3, so $AP : PD = 3 : 1$ and $PD$ is $\frac{1}{4}$ of $AD$. The area of $BPD$ is $20 \div 4 = 5$.

**Answer: (B) 5**
