---
order: 17
difficulty: medium
lesson: 02-ceva-and-menelaus
choices: ["$\\frac{2}{5}$", "$\\frac{3}{5}$", "$\\frac{2}{3}$", "$\\frac{3}{2}$", "$\\frac{5}{2}$"]
answer: A
mistakes:
  B: "That compares $PAB$ to $PBC$. Use the two triangles that share side $AP$."
  C: "That compares $PBC$ to $PCA$. Use the two triangles that share side $AP$."
  D: "That compares $PCA$ to $PBC$. Use the two triangles that share side $AP$."
  E: "That's $\\frac{DC}{BD}$. Turn it over."
verify: "((A, B, C) => ((X, T) => ((t) => toFraction(t / (1 - t)))(T(B, C, A, X)))([(10 * A[0] + 15 * B[0] + 6 * C[0]) / 31, (10 * A[1] + 15 * B[1] + 6 * C[1]) / 31], (p, q, r, s) => ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / ((q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]))))([1, 6], [0, 0], [7, 0])"
---

Point $P$ is inside triangle $ABC$. The areas of triangles $PAB$, $PBC$ and $PCA$ are 6, 10 and 15. Line $AP$ meets $BC$ at $D$. What is $\frac{BD}{DC}$, in lowest terms?

## Hint

Triangles $PAB$ and $PCA$ share the side $AP$.

## Hint 2

With $AP$ as the base, their heights are in the ratio $BD : DC$.

## Solution

Triangles $PAB$ and $PCA$ share the base $AP$, and their heights to line $AD$ are in the ratio $BD : DC$. So $\frac{BD}{DC} = \frac{6}{15} = \frac{2}{5}$.

**Answer: (A) $\frac{2}{5}$**
