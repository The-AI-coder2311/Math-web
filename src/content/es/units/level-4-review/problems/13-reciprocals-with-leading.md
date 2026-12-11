---
order: 13
difficulty: medium
from: polynomials/02-vieta-any-degree
choices: ["$\\frac{5}{8}$","$\\frac{3}{4}$","$\\frac{5}{4}$","$\\frac{8}{5}$"]
answer: A
mistakes:
  B: "Eso usa la suma de las raíces arriba. Los recíprocos suman (por parejas) ÷ (producto)."
  C: "Divide los dos valores de Vieta entre el coeficiente principal, 2."
  D: "Esa es la fracción al revés: producto entre suma por parejas."
verify: "toFraction(sum(roots([2, -6, 5, -8]).map((z) => z[0] / (z[0] ** 2 + z[1] ** 2))))"
---

¿Cuánto suman los recíprocos de las raíces de $2x^3 - 6x^2 + 5x - 8$?

## Hint

$\frac{1}{r} + \frac{1}{s} + \frac{1}{t} = \frac{rs + st + tr}{rst}$.

## Hint 2

Con coeficiente principal 2, la suma por parejas es $\frac{5}{2}$ y el producto es $\frac{8}{2} = 4$.

## Solution

La suma por parejas es $\frac{5}{2}$ y el producto es 4, así que los recíprocos suman $\frac{5/2}{4} = \frac{5}{8}$.

**Respuesta: (A) $\frac{5}{8}$**
