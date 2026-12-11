---
order: 22
difficulty: easy
lesson: 03-roots-of-unity
choices: ["-1","0","1","2","3"]
answer: A
mistakes:
  B: "Eso es $1 + \\omega + \\omega^2$. Aquí no se suma el 1."
  C: "Reduce los exponentes módulo 3: 10 deja 1 y 20 deja 2."
  D: "$\\omega^{10}$ y $\\omega^{20}$ no son los dos 1. Reduce los exponentes módulo 3."
  E: "Eso requeriría que las tres raíces cúbicas fueran 1."
verify: "Math.round(((w) => cprod(Array(10).fill(w))[0] + cprod(Array(20).fill(w))[0])([-0.5, Math.sqrt(3) / 2]))"
---

Sea $\omega$ una solución de $z^3 = 1$ distinta de 1. ¿Cuánto es $\omega^{10} + \omega^{20}$?

## Hint

$\omega^3 = 1$, así que reduce los exponentes módulo 3.

## Hint 2

$\omega^{10} = \omega$ y $\omega^{20} = \omega^2$. Y $1 + \omega + \omega^2 = 0$.

## Solution

**Paso 1.** $\omega^{10} = \omega$ y $\omega^{20} = \omega^2$.

**Paso 2.** Como $1 + \omega + \omega^2 = 0$, tenemos $\omega + \omega^2 = -1$.

**Respuesta: (A) -1**
