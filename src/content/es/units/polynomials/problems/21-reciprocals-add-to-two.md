---
order: 21
difficulty: medium
lesson: 02-vieta-any-degree
choices: ["3","6","11","12","18"]
answer: D
mistakes:
  A: "Revisa la fórmula: los recíprocos suman (por parejas) ÷ (producto), y el producto es 6."
  B: "Con eso los recíprocos suman 1."
  C: "Ese es el valor del polinomio con raíces 1, 2 y 3. Aquí los recíprocos deben sumar 2."
  E: "Con eso los recíprocos suman 3."
verify: "range(1, 30).find((c) => Math.abs(sum(roots([1, -6, c, -6]).map((z) => z[0] / (z[0] ** 2 + z[1] ** 2))) - 2) < 1e-6)"
---

¿Para qué valor de $c$ los recíprocos de las raíces de $x^3 - 6x^2 + cx - 6$ suman 2?

## Hint

Los recíprocos suman $\frac{rs + st + tr}{rst}$.

## Hint 2

Por Vieta, la suma por parejas es $c$ y el producto es 6.

## Solution

**Paso 1.** Los recíprocos suman $\frac{c}{6}$.

**Paso 2.** Igualando $\frac{c}{6} = 2$ queda $c = 12$.

**Respuesta: (D) 12**
