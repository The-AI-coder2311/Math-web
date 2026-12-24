---
order: 14
difficulty: medium
lesson: 02-ceva-and-menelaus
choices: ["3", "4", "5", "6", "8"]
answer: B
mistakes:
  A: "That's $CD$, which was given."
  C: "That uses $\\frac{BC}{CD}$. The ratio you need is $\\frac{BD}{DC}$, measured all the way from $B$."
  D: "That's $EA$. The question asks for $CE$."
  E: "The ratio $\\frac{CE}{EA}$ is $\\frac{2}{3}$, not 4."
verify: "((A, B, C) => ((D, F) => ((T) => Math.round(10 * T(C, A, D, F) * 1e6) / 1e6)((p, q, r, s) => ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / ((q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]))))([9, 0], [2 / 3, 4]))([1, 6], [0, 0], [6, 0])"
---

In triangle $ABC$, $BC = 6$ and $AC = 10$. Point $F$ is on side $AB$ with $AF : FB = 1 : 2$. Side $BC$ is extended past $C$ to a point $D$ with $CD = 3$. Line $FD$ crosses side $AC$ at $E$. What is $CE$?

## Hint

One straight line crosses all three sides (one of them extended), so use Menelaus's Theorem.

## Hint 2

$BD = 6 + 3 = 9$, so $\frac{BD}{DC} = 3$.

## Solution

By Menelaus's Theorem, $\frac{AF}{FB} \cdot \frac{BD}{DC} \cdot \frac{CE}{EA} = 1$, with lengths. So $\frac{1}{2} \cdot 3 \cdot \frac{CE}{EA} = 1$, and $\frac{CE}{EA} = \frac{2}{3}$. The 5 parts make 10, so each part is 2, and $CE = 2 \times 2 = 4$.

**Answer: (B) 4**
