---
order: 12
difficulty: medium
from: polynomials/02-vieta-any-degree
choices: ["-7","-1","0","1","11"]
answer: D
mistakes:
  A: "Eso usa $r + s + t = -4$. En $x^3 - 4x^2 + \\cdots$, Vieta da $r + s + t = 4$."
  B: "Eso es $P(-1)$. Cada factor $(-1 - r)$ es $-(1 + r)$, y tres signos menos cambian el signo."
  C: "Eso deja fuera el 1 que sale de multiplicar los tres 1."
  E: "Eso usa $rst = 5$. En un cúbico mónico, $rst$ es menos el término constante, así que es $-5$."
verify: "Math.round(cprod(roots([1, -4, 1, 5]).map((z) => [z[0] + 1, z[1]]))[0])"
---

Sean $r$, $s$ y $t$ las raíces de $x^3 - 4x^2 + x + 5$. ¿Cuánto es $(r + 1)(s + 1)(t + 1)$?

## Hint

Desarrolla el producto. Se arma con $r + s + t$, $rs + rt + st$ y $rst$.

## Hint 2

O escribe $P(x) = (x - r)(x - s)(x - t)$ y sustituye $x = -1$.

## Solution

**Paso 1.** Las fórmulas de Vieta dan $r + s + t = 4$, $rs + rt + st = 1$ y $rst = -5$.

**Paso 2.** Desarrollando, $(r + 1)(s + 1)(t + 1) = rst + (rs + rt + st) + (r + s + t) + 1$.

**Paso 3.** Eso es $-5 + 1 + 4 + 1 = 1$.

**Respuesta: (D) 1**

## Another way

$P(-1) = (-1 - r)(-1 - s)(-1 - t) = -(r + 1)(s + 1)(t + 1)$. Como $P(-1) = -1 - 4 - 1 + 5 = -1$, el producto es 1.
