---
order: 15
difficulty: medium
lesson: 02-ceva-and-menelaus
choices: ["$\\frac{2}{3}$", "1", "$\\frac{4}{3}$", "$\\frac{3}{2}$", "2"]
answer: D
mistakes:
  A: "That's $\\frac{BD}{DC}$. The ratio you want is its reciprocal."
  B: "$F$ would be a midpoint only if $D$ were one too."
  C: "Check the bisector ratio. It's $\\frac{4}{6}$, which is $\\frac{2}{3}$."
  E: "The three ratios have to multiply to 1. Check $\\frac{2}{3} \\times 1 \\times 2$."
verify: "((x) => ((A, B, C) => ((D, E, T, at) => ((t) => toFraction(Math.round(t / (1 - t) * 1e9) / 1e9))(T(A, B, C, at(A, D, T(A, D, B, E)))))([2, 0], [(A[0] + 5) / 2, A[1] / 2], (p, q, r, s) => ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / ((q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0])), (p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]))([x, Math.sqrt(16 - x * x)], [0, 0], [5, 0]))(0.5)"
---

In triangle $ABC$, $AB = 4$ and $AC = 6$. Segment $AD$ bisects angle $A$, with $D$ on $BC$, and $E$ is the midpoint of $AC$. Segments $AD$ and $BE$ cross at $P$, and line $CP$ meets $AB$ at $F$. What is $\frac{AF}{FB}$, in lowest terms?

## Hint

The Angle Bisector Theorem gives one ratio, and the midpoint gives another.

## Hint 2

$\frac{BD}{DC} = \frac{4}{6}$ and $\frac{CE}{EA} = 1$.

## Solution

By the Angle Bisector Theorem, $\frac{BD}{DC} = \frac{4}{6} = \frac{2}{3}$. Since $E$ is a midpoint, $\frac{CE}{EA} = 1$. By Ceva's Theorem, $\frac{AF}{FB} \cdot \frac{2}{3} \cdot 1 = 1$, so $\frac{AF}{FB} = \frac{3}{2}$.

**Answer: (D) $\frac{3}{2}$**
