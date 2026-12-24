---
order: 7
difficulty: medium
lesson: 01-mass-points
choices: ["4", "5", "7", "10", "12"]
answer: D
mistakes:
  A: "That's $PD$. You want the other piece."
  B: "That's the number of parts in $AP$. Each part has length 2."
  C: "That's half of $AD$, but $P$ isn't the midpoint."
  E: "Check the masses: $AP : PD$ is $5 : 2$."
verify: "((A, B, C) => ((at, T, area) => Math.round(14 * T(A, at(B, C, 4 / 10), B, at(A, C, 1 / 2)) * 1e6) / 1e6)((p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])], (p, q, r, s) => ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / ((q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0])), (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2))([1, 6], [0, 0], [7, 0])"
---

In triangle $ABC$, point $D$ is on side $BC$ and point $E$ is on side $AC$. The lengths are $BD = 4$, $DC = 6$ and $AD = 14$, and $E$ is the midpoint of $AC$. Segments $AD$ and $BE$ cross at $P$. What is $AP$?

## Hint

Find the masses at the three corners.

## Hint 2

With 3 at $B$ and 2 at $C$, the mass at $A$ is 2. What is the mass at $D$?

## Solution

Put 3 at $B$ and 2 at $C$, since $3 \times 4 = 2 \times 6$. The mass at $A$ is also 2, because $E$ is a midpoint. The mass at $D$ is $3 + 2 = 5$. So $AP : PD = 5 : 2$, which makes 7 parts in 14, and each part is 2. So $AP = 5 \times 2 = 10$.

**Answer: (D) 10**
