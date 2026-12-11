---
order: 7
difficulty: medium
lesson: 01-what-is-a-log
choices: ["$\\frac{2}{3}$","$\\frac{3}{4}$","$\\frac{3}{2}$","2","3"]
answer: A
mistakes:
  B: "Escribe los dos números como potencias de 2: 8 es 2³ y 4 es 2²."
  C: "Eso es $\\log_4 8$. Aquí la base es 8."
  D: "Eso es $\\log_2 4$. Aquí la base es 8."
  E: "Eso es $\\log_2 8$. Aquí la base es 8."
verify: "toFraction(Math.log(4) / Math.log(8))"
---

¿Cuánto es $\log_8 4$?

## Hint

Escribe 8 y 4 como potencias de 2.

## Hint 2

$8^y = 4$ se vuelve $2^{3y} = 2^2$.

## Solution

**Paso 1.** $8 = 2^3$ y $4 = 2^2$, así que $8^y = 4$ significa $2^{3y} = 2^2$.

**Paso 2.** Así que $3y = 2$ y $y = \frac{2}{3}$.

**Comprueba:** la raíz cúbica de 8 es 2, y al cuadrado da 4.

**Respuesta: (A) $\frac{2}{3}$**
