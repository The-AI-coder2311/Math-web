---
order: 9
difficulty: hard
lesson: 01-mass-points
choices: ["15", "20", "25", "30", "35"]
answer: C
mistakes:
  A: "That's the area of triangle $ABP$."
  B: "That's the area of triangle $ABD$."
  D: "That's the area of triangle $BEC$. Take away triangle $BPD$."
  E: "That takes triangle $BPD$ away from triangle $ADC$, but $BPD$ isn't inside it."
verify: "((A, B, C) => ((at, T, area) => ((D, E) => ((X) => Math.round(60 * (area(X, D, C) + area(X, C, E)) / area(A, B, C) * 1e6) / 1e6)(at(A, D, T(A, D, B, E))))(at(B, C, 1 / 3), at(A, C, 1 / 2)))((p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])], (p, q, r, s) => ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / ((q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0])), (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2))([1, 6], [0, 0], [7, 0])"
---

In triangle $ABC$, point $D$ is on side $BC$ and point $E$ is on side $AC$. The ratio $BD : DC$ is $1 : 2$, and $E$ is the midpoint of $AC$. Segments $AD$ and $BE$ cross at $P$. The area of triangle $ABC$ is 60. What is the area of quadrilateral $PDCE$?

## Hint

Look for a triangle that contains $PDCE$ and one other small piece.

## Hint 2

Quadrilateral $PDCE$ is triangle $BEC$ with triangle $BPD$ removed.

## Solution

Triangle $BEC$ is half of $ABC$, because $E$ is a midpoint, so its area is 30. By masses, $AP : PD = 3 : 1$, so triangle $BPD$ is $\frac{1}{4}$ of triangle $ABD$, which is $\frac{1}{4} \times 20 = 5$. The quadrilateral is $30 - 5 = 25$.

**Answer: (C) 25**
