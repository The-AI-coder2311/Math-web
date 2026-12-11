---
order: 25
difficulty: medium
lesson: 03-geometric-probability
choices: ["$\\frac{1}{2}$","$\\frac{5}{8}$","$\\frac{3}{4}$","$\\frac{7}{8}$","1"]
answer: D
mistakes:
  A: "Esa es la probabilidad de que la suma sea menor que 1."
  B: "Dibuja la recta x + y = 3/2. La parte de arriba es un triangulito en la esquina."
  C: "Revisa el triángulo de la esquina. Sus catetos miden 1/2, así que su área es 1/8, no 1/4."
  E: "Dos números cerca de 1 suman casi 2, así que la suma puede ser 3/2 o más."
verify: "toFraction(sum(range(0, 999).map((i) => Math.min(1, Math.max(0, 1.5 - (i + 0.5) / 1000)))) / 1000)"
---

Se eligen al azar dos números $x$ y $y$, cada uno entre 0 y 1. ¿Cuál es la probabilidad de que $x + y < \frac{3}{2}$?

## Hint

Dibuja el cuadrado unitario y la recta $x + y = \frac{3}{2}$.

## Hint 2

La recta corta un triángulo en la esquina cerca de $(1, 1)$, con catetos de longitud $\frac{1}{2}$.

## Solution

**Paso 1.** La región mala, $x + y \ge \frac{3}{2}$, es el triángulo con vértices $(\frac{1}{2}, 1)$, $(1, 1)$ y $(1, \frac{1}{2})$. Su área es $\frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} = \frac{1}{8}$.

**Paso 2.** La región buena tiene área $1 - \frac{1}{8} = \frac{7}{8}$.

**Respuesta: (D) $\frac{7}{8}$**
