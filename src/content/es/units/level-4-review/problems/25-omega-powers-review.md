---
order: 25
difficulty: medium
from: complex-numbers/03-roots-of-unity
choices: ["-2","-1","0","1"]
answer: B
mistakes:
  A: "Las dos potencias son raíces cúbicas distintas, no las dos iguales a −1."
  C: "Eso sería $1 + \\omega + \\omega^2$. Aquí falta el 1."
  D: "Reduce los exponentes módulo 3: dejan 1 y 2."
verify: "Math.round(((w) => cprod(Array(2026).fill(w))[0] + cprod(Array(2027).fill(w))[0])([-0.5, Math.sqrt(3) / 2]))"
---

Sea $\omega$ una solución de $z^3 = 1$ distinta de 1. ¿Cuánto es $\omega^{2026} + \omega^{2027}$?

## Hint

Reduce los exponentes módulo 3.

## Hint 2

$2026 = 3 \times 675 + 1$.

## Solution

$\omega^{2026} = \omega$ y $\omega^{2027} = \omega^2$. Como $1 + \omega + \omega^2 = 0$, la suma es $-1$.

**Respuesta: (B) -1**
