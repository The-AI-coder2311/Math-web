---
order: 5
difficulty: easy
from: polynomials/01-remainder-and-factor
choices: ["3","7","11","19"]
answer: C
mistakes:
  A: "Eso es P(−2). Dividir entre x − 2 significa sustituir 2."
  B: "Ese es el término constante. Sustituye x = 2."
  D: "Revisa el signo del término del medio: $-2 \\times 2 = -4$."
verify: "[1, 0, -2, 7].reduce((acc, c) => acc * 2 + c, 0)"
---

¿Cuál es el residuo al dividir $x^3 - 2x + 7$ entre $x - 2$?

## Hint

Usa el Teorema del Residuo.

## Hint 2

Sustituye $x = 2$.

## Solution

El residuo es $P(2) = 8 - 4 + 7 = 11$.

**Respuesta: (C) 11**
