---
order: 22
difficulty: easy
lesson: 03-building-new-polynomials
choices: ["-5","-3","3","5","9"]
answer: B
mistakes:
  A: "Revisa la aritmética: 1 − 6 + 2 = −3."
  C: "Revisa el signo: (r − 1)(s − 1) es igual a (1 − r)(1 − s), que es P(1) = −3."
  D: "Eso es P(−1) con un error de signo. Sustituye 1."
  E: "Eso es P(−1). Desplazar en −1 significa sustituir 1."
verify: "((rr, ss) => Math.round((rr - 1) * (ss - 1)))(3 + Math.sqrt(7), 3 - Math.sqrt(7))"
---

Sean $r$ y $s$ las raíces de $x^2 - 6x + 2$. ¿Cuánto es $(r - 1)(s - 1)$?

## Hint

Como $x^2 - 6x + 2 = (x - r)(x - s)$, prueba sustituir $x = 1$.

## Hint 2

$(1 - r)(1 - s) = (r - 1)(s - 1)$, porque hay dos cambios de signo.

## Solution

**Paso 1.** $(r - 1)(s - 1) = (1 - r)(1 - s) = P(1)$.

**Paso 2.** $P(1) = 1 - 6 + 2 = -3$.

**Respuesta: (B) -3**

## Another way

Desarrolla: $rs - (r + s) + 1 = 2 - 6 + 1 = -3$.
