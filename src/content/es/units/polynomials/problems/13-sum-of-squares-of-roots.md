---
order: 13
difficulty: medium
lesson: 02-vieta-any-degree
choices: ["6","14","16","18","22"]
answer: B
mistakes:
  A: "Revisa la suma por parejas. Es +1, así que resta 2, no 10."
  C: "Ese es el cuadrado de la suma. Resta el doble de los productos por parejas."
  D: "Sumaste el doble de la suma por parejas. Hay que restarlo."
  E: "Revisa la fórmula: (suma)² − 2 × (por parejas)."
verify: "sum(range(-20, 20).filter((x) => x ** 3 - 4 * x ** 2 + x + 6 === 0).map((x) => x * x))"
---

Sean $r$, $s$ y $t$ las raíces de $x^3 - 4x^2 + x + 6$. ¿Cuánto es $r^2 + s^2 + t^2$?

## Hint

Eleva al cuadrado la suma de las raíces.

## Hint 2

$r^2 + s^2 + t^2 = (r + s + t)^2 - 2(rs + st + tr)$.

## Solution

**Paso 1.** Por Vieta, $r + s + t = 4$ y $rs + st + tr = 1$.

**Paso 2.** $r^2 + s^2 + t^2 = 4^2 - 2 \times 1 = 14$.

**Comprueba:** las raíces son 3, 2 y $-1$, y $9 + 4 + 1 = 14$.

**Respuesta: (B) 14**
