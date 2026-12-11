---
order: 3
difficulty: easy
lesson: 01-remainder-and-factor
choices: ["-3","-1","0","1","3"]
answer: B
mistakes:
  A: "Revisa la aritmética: 8 − 8 + 4 = 4, así que 4k debe ser −4."
  C: "Con k = 0, P(2) = 8 − 8 + 4 = 4, no 0."
  D: "Revisa el signo. Necesitas 4k + 4 = 0."
  E: "Sustituye x = 2 e iguala el resultado a 0."
verify: "range(-10, 10).find((k) => [1, k, -4, 4].reduce((acc, c) => acc * 2 + c, 0) === 0)"
---

¿Para qué valor de $k$ es $x - 2$ un factor de $x^3 + kx^2 - 4x + 4$?

## Hint

Por el Teorema del Factor, $x - 2$ es un factor exactamente cuando $P(2) = 0$.

## Hint 2

$P(2) = 8 + 4k - 8 + 4$.

## Solution

**Paso 1.** Necesitamos $P(2) = 0$: $8 + 4k - 8 + 4 = 0$, así que $4k + 4 = 0$.

**Paso 2.** Entonces $k = -1$. Comprueba: $8 - 4 - 8 + 4 = 0$.

**Respuesta: (B) -1**
