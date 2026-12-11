---
order: 24
difficulty: easy
lesson: 03-geometric-probability
choices: ["$\\frac{\\pi}{16}$","$\\frac{1}{4}$","$\\frac{\\pi}{8}$","$\\frac{\\pi}{4}$","$\\frac{\\pi}{2}$"]
answer: A
mistakes:
  B: "Eso compara el ancho del círculo con el área del cuadrado. Compara las dos áreas."
  C: "Revisa el área del cuadrado. Es $4 \\times 4 = 16$."
  D: "Ese sería un círculo que toca los cuatro lados. Este círculo tiene radio 1, no 2."
  E: "Revisa ambas áreas: el círculo mide π y el cuadrado 16."
verify: "'\\\\pi/' + 1 / (Math.PI * 1 ** 2 / (4 * 4) / Math.PI)"
---

Un dardo cae en un punto al azar dentro de un cuadrado de lado 4. En el centro del cuadrado hay un círculo de radio 1. ¿Cuál es la probabilidad de que el dardo caiga dentro del círculo?

## Hint

Divide el área del círculo entre el área del cuadrado.

## Hint 2

El área del círculo es $\pi \times 1^2 = \pi$.

## Solution

**Paso 1.** Círculo: $\pi \times 1^2 = \pi$. Cuadrado: $4 \times 4 = 16$.

**Paso 2.** La probabilidad es $\frac{\pi}{16}$.

**Respuesta: (A) $\frac{\pi}{16}$**
