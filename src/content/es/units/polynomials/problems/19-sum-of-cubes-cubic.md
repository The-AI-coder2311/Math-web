---
order: 19
difficulty: hard
lesson: 03-building-new-polynomials
choices: ["8","14","20","26","36"]
answer: C
mistakes:
  A: "Eso es la suma de las raíces al cubo, 2³. Eleva cada raíz al cubo y luego suma."
  B: "Esa es la suma de los cuadrados de las raíces."
  D: "Revisa el signo de la raíz −2. Su cubo es −8."
  E: "Eso suma 8 por la raíz −2 en lugar de restarlo."
verify: "sum(range(-20, 20).filter((x) => x ** 3 - 2 * x ** 2 - 5 * x + 6 === 0).map((x) => x ** 3))"
---

Sean $r$, $s$ y $t$ las raíces de $x^3 - 2x^2 - 5x + 6$. ¿Cuánto es $r^3 + s^3 + t^3$?

## Hint

Cada raíz cumple $r^3 = 2r^2 + 5r - 6$. Suma estas tres ecuaciones.

## Hint 2

Necesitas $r^2 + s^2 + t^2 = 2^2 - 2 \times (-5) = 14$.

## Solution

**Paso 1.** Cada raíz cumple $r^3 = 2r^2 + 5r - 6$. Sumando sobre las tres raíces:

$$r^3 + s^3 + t^3 = 2(r^2 + s^2 + t^2) + 5(r + s + t) - 18$$

**Paso 2.** Por Vieta, $r + s + t = 2$ y $r^2 + s^2 + t^2 = 4 + 10 = 14$.

**Paso 3.** Así que la suma es $28 + 10 - 18 = 20$.

**Comprueba:** las raíces son 1, 3 y $-2$, y $1 + 27 - 8 = 20$.

**Respuesta: (C) 20**
