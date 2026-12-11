---
order: 18
difficulty: medium
from: expected-value/03-geometric-probability
choices: ["$\\frac{1}{3}$","$\\frac{1}{2}$","$\\frac{3}{5}$","$\\frac{2}{3}$","$\\frac{3}{4}$"]
answer: D
mistakes:
  A: "Esa es la probabilidad de que $y$ sea mayor."
  B: "Eso sería correcto si los dos números vinieran del mismo intervalo. Aquí x tiene más espacio."
  C: "Eso es $\\frac{3}{3 + 2}$, que compara longitudes. Dibuja el rectángulo y compara áreas."
  E: "El rectángulo tiene área $3 \\times 2 = 6$, no 8. La región donde $y > x$ es un triángulo de área 2."
verify: "toFraction(sum(range(0, 1999).map((k) => 3 - (k + 0.5) / 1000)) / 1000 / 6)"
---

Se elige un número $x$ al azar de 0 a 3, y un número $y$ al azar de 0 a 2. Todos los valores son igual de probables. ¿Cuál es la probabilidad de que $x > y$?

## Hint

Dibuja la pareja $(x, y)$ como un punto en un rectángulo de 3 por 2. ¿Qué parte cumple $x > y$?

## Hint 2

La parte donde $y > x$ es un triángulo arriba de la recta $y = x$. Es más fácil de calcular.

## Solution

**Paso 1.** El punto $(x, y)$ puede estar en cualquier lugar de un rectángulo de área $3 \times 2 = 6$ con la misma probabilidad.

**Paso 2.** Los puntos con $y > x$ forman un triángulo con vértices $(0, 0)$, $(0, 2)$ y $(2, 2)$. Su área es $\frac{1}{2} \times 2 \times 2 = 2$.

**Paso 3.** Así que $x > y$ en un área de $6 - 2 = 4$, y la probabilidad es $\frac{4}{6} = \frac{2}{3}$.

**Respuesta: (D) $\frac{2}{3}$**
