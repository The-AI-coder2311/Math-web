---
order: 7
difficulty: medium
lesson: 01-unit-circle
choices: ["$\\frac{17}{4}$","8","$\\frac{17}{2}$","9","17"]
answer: C
mistakes:
  A: "Cada pareja suma 1, no 1/2."
  B: "No olvides el término del centro, $\\cos^2 45° = \\frac{1}{2}$."
  D: "El término del centro es $\\cos^2 45° = \\frac{1}{2}$, no 1."
  E: "Cada término es el cuadrado de un coseno, que es menor que 1. Junta los términos en parejas en lugar de contarlos."
verify: "toFraction(sum(range(1, 17).map((k) => Math.cos(5 * k * Math.PI / 180) ** 2)))"
---

¿Cuánto es $\cos^2 5° + \cos^2 10° + \cos^2 15° + \cdots + \cos^2 85°$?

## Hint

Junta $5°$ con $85°$, $10°$ con $80°$, etcétera.

## Hint 2

$\cos^2\theta + \cos^2(90° - \theta) = \cos^2\theta + \sin^2\theta = 1$.

## Solution

**Paso 1.** Hay 17 términos: $5°, 10°, \dots, 85°$. Juntar $\theta$ con $90° - \theta$ da 8 parejas, cada una suma 1.

**Paso 2.** El término del centro es $\cos^2 45° = \frac{1}{2}$.

**Paso 3.** Total: $8 + \frac{1}{2} = \frac{17}{2}$.

**Respuesta: (C) $\frac{17}{2}$**
