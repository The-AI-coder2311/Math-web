---
order: 2
difficulty: easy
lesson: 01-what-is-a-log
choices: ["-8","-4","-3","$-\\frac{1}{3}$","3"]
answer: C
mistakes:
  A: "La respuesta es un exponente, no el número 8."
  B: "Revisa la potencia: 2 a la −4 es 1/16."
  D: "Eso voltea la respuesta. $2^{-3} = \\frac{1}{8}$, así que el logaritmo es −3."
  E: "Eso es $\\log_2 8$. Un número entre 0 y 1 tiene logaritmo negativo."
verify: "Math.round(Math.log(1 / 8) / Math.log(2))"
---

¿Cuánto es $\log_2 \frac{1}{8}$?

## Hint

Escribe $\frac{1}{8}$ como potencia de 2.

## Hint 2

$\frac{1}{8} = \frac{1}{2^3} = 2^{-3}$.

## Solution

**Paso 1.** $\frac{1}{8} = 2^{-3}$.

**Paso 2.** Así que $\log_2 \frac{1}{8} = -3$.

**Respuesta: (C) -3**
