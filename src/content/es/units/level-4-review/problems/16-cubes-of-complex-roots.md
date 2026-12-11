---
order: 16
difficulty: hard
from: polynomials/03-building-new-polynomials
choices: ["-10","-2","2","10","26"]
answer: A
mistakes:
  B: "Revisa la fórmula: (r + s)³ − 3rs(r + s) = 8 − 18."
  C: "Revisa el signo: a 8 se le resta 3rs(r + s) = 18."
  D: "Revisa el signo del resultado. 8 − 18 es negativo."
  E: "Eso suma 3rs(r + s). La identidad lo resta."
verify: "Math.round(sum(roots([1, -2, 3]).map((z) => cprod([z, z, z])[0])))"
---

Sean $r$ y $s$ las raíces de $x^2 - 2x + 3 = 0$. ¿Cuánto es $r^3 + s^3$?

## Hint

Usa $r^3 + s^3 = (r + s)^3 - 3rs(r + s)$. Las raíces no son reales, pero Vieta sigue funcionando.

## Hint 2

$r + s = 2$ y $rs = 3$.

## Solution

$r^3 + s^3 = 2^3 - 3 \times 3 \times 2 = 8 - 18 = -10$.

**Respuesta: (A) -10**
