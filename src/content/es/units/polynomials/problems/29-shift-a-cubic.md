---
order: 29
difficulty: medium
lesson: 03-building-new-polynomials
choices: ["-29","-1","11","29","33"]
answer: D
mistakes:
  A: "Eso es P(−2). Con tres raíces, (r + 2)(s + 2)(t + 2) = −P(−2)."
  B: "Eso es P(0) con el signo del producto. Sustituye −2."
  C: "Revisa P(−2): −8 − 12 − 8 − 1 = −29."
  E: "Revisa el signo del término x² en x = −2: −3 × 4 = −12."
verify: "(() => { const A = [[2, 0, 1], [1, 2, -4], [0, 1, 5]]; return A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]); })()"
---

Sean $r$, $s$ y $t$ las raíces de $P(x) = x^3 - 3x^2 + 4x - 1$. ¿Cuánto es $(r + 2)(s + 2)(t + 2)$?

## Hint

$P(x) = (x - r)(x - s)(x - t)$. ¿Qué valor de $x$ hace que cada factor se parezca a $r + 2$?

## Hint 2

$P(-2) = (-2 - r)(-2 - s)(-2 - t) = -(r + 2)(s + 2)(t + 2)$.

## Solution

**Paso 1.** $P(-2) = -(r + 2)(s + 2)(t + 2)$, porque hay tres cambios de signo.

**Paso 2.** $P(-2) = -8 - 12 - 8 - 1 = -29$, así que la respuesta es 29.

**Respuesta: (D) 29**

## Another way

Desarrolla: $rst + 2(rs + st + tr) + 4(r + s + t) + 8 = 1 + 8 + 12 + 8 = 29$.
