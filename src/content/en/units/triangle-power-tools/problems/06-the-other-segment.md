---
order: 6
difficulty: medium
lesson: 01-mass-points
choices: ["$\\frac{1}{3}$", "$\\frac{1}{2}$", "1", "2", "3"]
answer: B
mistakes:
  A: "That's $\\frac{BD}{DC}$, which was given."
  C: "The masses at $B$ and $E$ aren't equal."
  D: "That's $\\frac{PE}{BP}$. Turn it over."
  E: "That's $\\frac{DC}{BD}$, which was given."
verify: "((A, B, C) => ((at, T, area) => ((t) => toFraction(t / (1 - t)))(T(B, at(A, C, 2 / 3), A, at(B, C, 1 / 4))))((p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])], (p, q, r, s) => ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / ((q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0])), (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2))([1, 6], [0, 0], [7, 0])"
---

In triangle $ABC$, point $D$ is on side $BC$ and point $E$ is on side $AC$. The ratios are $BD : DC = 1 : 3$ and $AE : EC = 2 : 1$. Segments $AD$ and $BE$ cross at $P$. What is $\frac{BP}{PE}$, in lowest terms?

## Hint

Both ratios use the corner $C$, so choose its mass first.

## Hint 2

Try mass 2 at $C$, so that every mass is a whole number.

## Solution

Put 2 at $C$. Then $B$ needs 6, since $6 \times 1 = 2 \times 3$. And $A$ needs 1, since $1 \times 2 = 2 \times 1$. The mass at $E$ is $1 + 2 = 3$. So $BP : PE = 3 : 6 = 1 : 2$, and the ratio is $\frac{1}{2}$.

**Answer: (B) $\frac{1}{2}$**
