---
order: 24
difficulty: hard
from: triangle-power-tools/01-mass-points
choices: ["9", "15", "18", "24", "36"]
answer: A
mistakes:
  B: "That's the area of triangle $ADE$. Only part of it is in triangle $APE$."
  C: "That's the area of triangle $APC$. Since $E$ is a midpoint, take half."
  D: "That's the area of triangle $BPD$."
  E: "That's the area of triangle $ABP$."
verify: "((A, B, C, T, at, area) => ((D, E) => Math.round(90 * area(A, at(A, D, T(A, D, B, E)), E) / area(A, B, C) * 1e6) / 1e6)(at(B, C, 2 / 3), at(A, C, 1 / 2)))([1, 6], [0, 0], [7, 0], (p, q, r, s) => ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / ((q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0])), (p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])], (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2)"
---

In triangle $ABC$, point $D$ is on $BC$ with $BD : DC = 2 : 1$, and $E$ is the midpoint of $AC$. Segments $AD$ and $BE$ cross at $P$. The area of triangle $ABC$ is 90. What is the area of triangle $APE$?

## Hint

Use masses to find $AP : PD$.

## Hint 2

With 1 at $B$, 2 at $C$ and 2 at $A$, the mass at $D$ is 3.

## Solution

The masses 1 at $B$, 2 at $C$ and 2 at $A$ balance both sides, and $D$ has mass 3. So $AP : PD = 3 : 2$. Triangle $ADC$ has area $90 \div 3 = 30$. Triangle $APC$ is $\frac{3}{5}$ of that, which is 18. Since $E$ is the midpoint of $AC$, triangle $APE$ is half of $APC$, which is $18 \div 2 = 9$.

**Answer: (A) 9**
