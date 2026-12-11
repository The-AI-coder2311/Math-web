---
order: 17
difficulty: medium
lesson: 02-identities
choices: ["$\\frac{7}{25}$","$\\frac{12}{25}$","$\\frac{24}{25}$","$\\frac{6}{5}$"]
answer: C
mistakes:
  A: "Eso es $\\cos 2\\theta$. La pregunta pide $\\sin 2\\theta$."
  B: "Eso es sin θ cos θ. La fórmula del ángulo doble lleva un 2 adelante."
  D: "Eso es 2 sin θ. Multiplica también por cos θ."
verify: "toFraction(Math.sin(2 * Math.asin(3 / 5)))"
---

Un ángulo $\theta$ es agudo y $\sin\theta = \frac{3}{5}$. ¿Cuánto es $\sin 2\theta$?

## Hint

Primero encuentra $\cos\theta$.

## Hint 2

$\cos\theta = \frac{4}{5}$, y $\sin 2\theta = 2\sin\theta\cos\theta$.

## Solution

**Paso 1.** $\cos\theta = \frac{4}{5}$, por el triángulo 3-4-5.

**Paso 2.** $\sin 2\theta = 2 \times \frac{3}{5} \times \frac{4}{5} = \frac{24}{25}$.

**Respuesta: (C) $\frac{24}{25}$**
