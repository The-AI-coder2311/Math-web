---
order: 18
difficulty: medium
lesson: 02-ceva-and-menelaus
choices: ["2", "4", "6", "8", "12"]
answer: B
mistakes:
  A: "That puts $D$ between $B$ and $C$, but $D$ is outside the segment."
  C: "That's $DC$ for a point between $B$ and $C$, but $D$ is outside the segment."
  D: "That's $BC$, which was given."
  E: "That's $DC$, the longer distance."
verify: "((A, B, C, T) => Math.round(-8 * T(B, C, [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], [A[0] + 0.75 * (B[0] - A[0]), A[1] + 0.75 * (B[1] - A[1])]) * 1e6) / 1e6)([1, 6], [0, 0], [8, 0], (p, q, r, s) => ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / ((q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0])))"
---

In triangle $ABC$, $BC = 8$, $E$ is the midpoint of $AC$, and $F$ is on $AB$ with $AF : FB = 3 : 1$. Line $EF$ meets the extension of $BC$ past $B$ at a point $D$. What is $BD$?

## Hint

One straight line crosses all three sides (one of them extended), so use Menelaus's Theorem.

## Hint 2

$3 \cdot \frac{BD}{DC} \cdot 1 = 1$, so $DC$ is 3 times $BD$.

## Solution

By Menelaus's Theorem, $\frac{AF}{FB} \cdot \frac{BD}{DC} \cdot \frac{CE}{EA} = 3 \cdot \frac{BD}{DC} \cdot 1 = 1$, so $DC = 3 \times BD$. Since $D$ is past $B$, $DC = BD + 8$. So $BD + 8 = 3 \times BD$, and $BD = 4$.

**Answer: (B) 4**
