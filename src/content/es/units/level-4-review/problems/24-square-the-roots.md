---
order: 24
difficulty: medium
from: polynomials/03-building-new-polynomials
choices: ["-28","-19","-10","10","28"]
answer: C
mistakes:
  A: "Eso usa $c = -9$. La constante es el producto de las nuevas raíces, $r^2s^2 = 9$."
  B: "Ese es solo $b$. Suma $c = 9$."
  D: "Eso cambia los dos signos. $b$ es menos la suma de las nuevas raíces, y $c$ es su producto."
  E: "Eso usa $b = 19$. Las nuevas raíces suman 19, así que $b = -19$."
verify: "((z) => Math.round(-(z[0] + z[1]) + z[0] * z[1]))(roots([1, -5, 3]).map((p) => p[0] ** 2))"
---

Las raíces de $x^2 - 5x + 3$ son $r$ y $s$. El cuadrático $x^2 + bx + c$ tiene raíces $r^2$ y $s^2$. ¿Cuánto es $b + c$?

## Hint

No necesitas $r$ y $s$. Encuentra la suma y el producto de $r^2$ y $s^2$.

## Hint 2

$r^2 + s^2 = (r + s)^2 - 2rs$.

## Solution

**Paso 1.** Las fórmulas de Vieta dan $r + s = 5$ y $rs = 3$.

**Paso 2.** Las nuevas raíces suman $r^2 + s^2 = 5^2 - 2 \cdot 3 = 19$ y multiplican $(rs)^2 = 9$.

**Paso 3.** Así que el nuevo cuadrático es $x^2 - 19x + 9$. Entonces $b + c = -19 + 9 = -10$.

**Respuesta: (C) -10**
