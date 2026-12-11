---
order: 30
difficulty: medium
lesson: 03-geometric-probability
choices: ["$\\frac{1}{4}$","$\\frac{1}{3}$","$\\frac{3}{8}$","$\\frac{1}{2}$","$\\frac{2}{3}$"]
answer: A
mistakes:
  B: "Dibuja la recta y = 2x. Toca el borde de arriba en x = 1/2, no en 2/3."
  C: "Revisa el triángulo. Sus vértices son (0, 0), (0, 1) y (1/2, 1)."
  D: "Esa es la probabilidad de que y sea mayor que x. Ser mayor que 2x es más difícil."
  E: "Revisa dónde la recta y = 2x toca el borde de arriba del cuadrado. Es en x = 1/2."
verify: "toFraction(sum(range(0, 999).map((i) => Math.max(0, 1 - 2 * (i + 0.5) / 1000))) / 1000)"
---

Se eligen al azar dos números $x$ y $y$, cada uno entre 0 y 1. ¿Cuál es la probabilidad de que $y$ sea más del doble de $x$?

## Hint

Dibuja la recta $y = 2x$ en el cuadrado unitario y sombrea la parte de arriba.

## Hint 2

La parte sombreada es un triángulo con vértices $(0, 0)$, $(0, 1)$ y $(\frac{1}{2}, 1)$.

## Solution

**Paso 1.** La recta $y = 2x$ va de $(0, 0)$ a $(\frac{1}{2}, 1)$. Arriba de ella hay un triángulo con base $\frac{1}{2}$ en el borde de arriba y altura 1.

**Paso 2.** Su área es $\frac{1}{2} \times \frac{1}{2} \times 1 = \frac{1}{4}$.

**Respuesta: (A) $\frac{1}{4}$**
