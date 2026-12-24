---
order: 20
difficulty: hard
lesson: 02-ceva-and-menelaus
choices: ["$\\frac{3}{2}$", "2", "3", "$\\frac{7}{2}$", "6"]
answer: D
mistakes:
  A: "That's only $\\frac{AF}{FB}$. The point $E$ matters too."
  B: "That's only $\\frac{AE}{EC}$. The point $F$ matters too."
  C: "That multiplies the two ratios. Check with masses."
  E: "Find the masses at $A$ and $D$ again. With 2 at $A$, the mass at $D$ is 7."
verify: "((A, B, C) => ((at, T, area) => ((t) => toFraction(t / (1 - t)))(((X) => T(A, at(B, C, T(B, C, A, X)), B, at(A, C, 2 / 3)))(at(B, at(A, C, 2 / 3), T(B, at(A, C, 2 / 3), C, at(A, B, 3 / 5))))))((p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])], (p, q, r, s) => ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / ((q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0])), (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2))([1, 6], [0, 0], [7, 0])"
---

In triangle $ABC$, point $F$ is on $AB$ with $AF : FB = 3 : 2$, and point $E$ is on $AC$ with $AE : EC = 2 : 1$. Segments $BE$ and $CF$ cross at $P$, and line $AP$ meets $BC$ at $D$. What is $\frac{AP}{PD}$, in lowest terms?

## Hint

Both ratios use the corner $A$, so choose its mass first.

## Hint 2

Try mass 2 at $A$. Then $B$ has mass 3. What about $C$?

## Solution

Put 2 at $A$. For $F$, $2 \times 3 = m \times 2$, so $B$ has mass 3. For $E$, $2 \times 2 = m \times 1$, so $C$ has mass 4. The mass at $D$ is $3 + 4 = 7$. So $AP : PD = 7 : 2$, and the ratio is $\frac{7}{2}$. Notice that $\frac{3}{2} + 2 = \frac{7}{2}$. That's always true: $\frac{AP}{PD} = \frac{AF}{FB} + \frac{AE}{EC}$.

**Answer: (D) $\frac{7}{2}$**
