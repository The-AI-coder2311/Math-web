---
order: 28
difficulty: hard
lesson: 03-building-new-polynomials
choices: ["5","8","11","13","18"]
answer: C
mistakes:
  A: "Ese es el quinto número de Fibonacci. Las sumas de potencias siguen la misma regla pero empiezan en 2 y 1."
  B: "Eso es p₄ + 1. Revisa la lista: 2, 1, 3, 4, 7, 11."
  D: "Ese es un número de Fibonacci. Las sumas de potencias empiezan con p₀ = 2, no 1."
  E: "Ese es p₆. Cuenta de nuevo los términos, empezando en p₀."
verify: "Math.round(((1 + Math.sqrt(5)) / 2) ** 5 + ((1 - Math.sqrt(5)) / 2) ** 5)"
---

Sean $r$ y $s$ las raíces de $x^2 - x - 1$. ¿Cuánto es $r^5 + s^5$?

## Hint

Cada raíz cumple $r^2 = r + 1$, así que $p_n = p_{n-1} + p_{n-2}$.

## Hint 2

Empieza con $p_0 = 2$ y $p_1 = 1$.

## Solution

**Paso 1.** Usa $p_n = p_{n-1} + p_{n-2}$ con $p_0 = 2$ y $p_1 = 1$.

**Paso 2.** La lista es 2, 1, 3, 4, 7, 11. Así que $p_5 = 11$.

**Respuesta: (C) 11**
