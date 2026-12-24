---
order: 10
difficulty: hard
lesson: 01-mass-points
choices: ["7", "12", "14", "21", "28"]
answer: B
mistakes:
  A: "Add up the three corner pieces again, and watch the overlaps."
  C: "The middle triangle isn't $\\frac{1}{6}$ of the whole."
  D: "The middle triangle isn't $\\frac{1}{4}$ of the whole. That's for lines joining midpoints."
  E: "The middle triangle isn't $\\frac{1}{3}$ of the whole. That's the area of $ABD$."
verify: "((A, B, C) => ((at, T, area) => ((D, E, F) => ((X, Y, Z) => Math.round(84 * area(X, Y, Z) / area(A, B, C) * 1e6) / 1e6)(at(A, D, T(A, D, B, E)), at(B, E, T(B, E, C, F)), at(C, F, T(C, F, A, D))))(at(B, C, 1 / 3), at(C, A, 1 / 3), at(A, B, 1 / 3)))((p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])], (p, q, r, s) => ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / ((q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0])), (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2))([1, 6], [0, 0], [7, 0])"
---

In triangle $ABC$, points $D$, $E$ and $F$ are on sides $BC$, $CA$ and $AB$ with $BD : DC = CE : EA = AF : FB = 1 : 2$. Segments $AD$, $BE$ and $CF$ form a small triangle in the middle. If the area of $ABC$ is 84, what is the area of the small triangle?

## Hint

Find where $AD$ and $BE$ cross, using masses.

## Hint 2

If $AD$ and $BE$ cross at $P$, find the area of triangle $ABP$. The two matching triangles have the same area.

## Solution

Let $AD$ and $BE$ cross at $P$. For $D$, put 2 at $B$ and 1 at $C$. Since $CE : EA = 1 : 2$, the mass at $A$ is $\frac{1}{2}$. Double everything: 4 at $B$, 2 at $C$ and 1 at $A$, so the mass at $D$ is 6. Then $AP : PD = 6 : 1$, and $AP$ is $\frac{6}{7}$ of $AD$. Triangle $ABD$ has area $84 \div 3 = 28$, so triangle $ABP$ has area $\frac{6}{7} \times 28 = 24$. In the same way, two more triangles have area 24. Together the three triangles and the small one fill $ABC$ with no overlap, so the small one is $84 - 3 \times 24 = 12$.

**Answer: (B) 12**
