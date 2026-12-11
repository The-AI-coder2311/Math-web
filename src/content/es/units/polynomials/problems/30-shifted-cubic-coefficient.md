---
order: 30
difficulty: hard
lesson: 03-building-new-polynomials
choices: ["-6","-3","0","3","6"]
answer: C
mistakes:
  A: "Revisa la dirección de la sustitución. Las raíces r + 1 salen de cambiar x por x − 1."
  B: "Ese es el coeficiente de x original. Cambia al sustituir."
  D: "Ese es el coeficiente que viene solo de (x − 1)³. La parte −3(x − 1) lo cancela."
  E: "Tal vez sustituiste x + 1. Para raíces que aumentan en 1, usa x − 1."
verify: "(() => { const cube = [[-1, 1], [-1, 1], [-1, 1]].reduce((p, q) => Array.from({ length: p.length + q.length - 1 }, (_, i) => sum(q.map((c, j) => c * (p[i - j] ?? 0)))), [1]); return cube[1] - 3; })()"
---

Sean $r$, $s$ y $t$ las raíces de $x^3 - 3x + 1$. Un cúbico con coeficiente principal 1 tiene raíces $r + 1$, $s + 1$ y $t + 1$. ¿Cuál es su coeficiente de $x$?

## Hint

Las raíces que aumentan en 1 salen de sustituir $x - 1$ en lugar de $x$.

## Hint 2

Desarrolla $(x - 1)^3 - 3(x - 1) + 1$.

## Solution

**Paso 1.** El nuevo cúbico es $(x - 1)^3 - 3(x - 1) + 1$.

**Paso 2.** Desarrolla: $x^3 - 3x^2 + 3x - 1 - 3x + 3 + 1 = x^3 - 3x^2 + 3$.

**Paso 3.** Los términos con $x$ se cancelan, así que el coeficiente es 0.

**Respuesta: (C) 0**

## Another way

La nueva suma por parejas es $(r + 1)(s + 1) + \dots = (rs + st + tr) + 2(r + s + t) + 3 = -3 + 0 + 3 = 0$.
