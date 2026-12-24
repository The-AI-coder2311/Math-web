---
order: 4
difficulty: medium
lesson: 01-mass-points
choices: ["$\\frac{1}{3}$", "1", "2", "3", "4"]
answer: D
mistakes:
  A: "That's $\\frac{PD}{AP}$. Turn it over."
  B: "That's $\\frac{BP}{PE}$."
  C: "That's the ratio for two medians, but $D$ isn't a midpoint."
  E: "That's $\\frac{AD}{PD}$, which uses the whole segment."
verify: "((A, B, C) => ((at, T, area) => ((t) => Math.round(t / (1 - t) * 1e6) / 1e6)(T(A, at(B, C, 1 / 3), B, at(A, C, 1 / 2))))((p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])], (p, q, r, s) => ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / ((q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0])), (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2))([1, 6], [0, 0], [7, 0])"
---

In triangle $ABC$, point $D$ is on side $BC$ and point $E$ is on side $AC$. The ratio $BD : DC$ is $1 : 2$, and $E$ is the midpoint of $AC$. Segments $AD$ and $BE$ cross at $P$. What is $\frac{AP}{PD}$?

## Hint

Put masses at $B$ and $C$ so that they balance at $D$.

## Hint 2

With 2 at $B$ and 1 at $C$, what mass at $A$ balances at $E$?

## Solution

Put 2 at $B$ and 1 at $C$, so they balance at $D$ with total mass 3. Since $E$ is a midpoint, $A$ has the same mass as $C$, which is 1. On $AD$, the masses are 1 at $A$ and 3 at $D$, so $AP : PD = 3 : 1$.

**Answer: (D) 3**
