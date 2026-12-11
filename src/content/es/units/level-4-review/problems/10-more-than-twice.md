---
order: 10
difficulty: easy
from: expected-value/03-geometric-probability
choices: ["$\\frac{1}{8}$","$\\frac{1}{4}$","$\\frac{1}{3}$","$\\frac{1}{2}$"]
answer: B
mistakes:
  A: "Revisa el triángulo. Sus vértices son (0, 0), (1, 0) y (1, 1/2)."
  C: "Dibuja la recta y = x/2. Toca el borde derecho a la altura 1/2."
  D: "Esa es la probabilidad de que x sea mayor que y. Ser mayor que 2y es más difícil."
verify: "toFraction(sum(range(0, 999).map((i) => Math.min(1, ((i + 0.5) / 1000) / 2))) / 1000)"
---

Se eligen al azar dos números $x$ y $y$, cada uno entre 0 y 1. ¿Cuál es la probabilidad de que $x > 2y$?

## Hint

Dibuja la recta $y = \frac{x}{2}$ en el cuadrado unitario y sombrea debajo de ella.

## Hint 2

La parte sombreada es un triángulo con vértices $(0, 0)$, $(1, 0)$ y $(1, \frac{1}{2})$.

## Solution

La región $y < \frac{x}{2}$ es un triángulo con base 1 y altura $\frac{1}{2}$, así que su área es $\frac{1}{4}$.

**Respuesta: (B) $\frac{1}{4}$**
