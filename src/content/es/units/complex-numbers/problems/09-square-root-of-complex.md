---
order: 9
difficulty: hard
lesson: 01-imaginary-unit
choices: ["2","3","4","5","6"]
answer: C
mistakes:
  A: "Revisa tus valores en las dos ecuaciones: x² − y² = 8 y 2xy = 6."
  B: "Ese es solo x. Suma y."
  D: "Revisa 2xy = 6: con x = 3, y debe ser 1."
  E: "Eso es 2xy, la parte imaginaria. Primero encuentra x y y."
verify: "product(range(1, 10), range(-10, 10)).filter(([x, y]) => x * x - y * y === 8 && 2 * x * y === 6).map(([x, y]) => x + y)[0]"
---

Los números reales $x$ y $y$, con $x > 0$, cumplen $(x + yi)^2 = 8 + 6i$. ¿Cuánto es $x + y$?

## Hint

Desarrolla el cuadrado e iguala las partes real e imaginaria.

## Hint 2

$x^2 - y^2 = 8$ y $2xy = 6$.

## Solution

**Paso 1.** $(x + yi)^2 = x^2 - y^2 + 2xyi$, así que $x^2 - y^2 = 8$ y $xy = 3$.

**Paso 2.** Prueba $x = 3$, $y = 1$: $9 - 1 = 8$. Funciona, y $x > 0$.

**Paso 3.** Así que $x + y = 4$. Comprueba: $(3 + i)^2 = 9 + 6i - 1 = 8 + 6i$.

**Respuesta: (C) 4**
