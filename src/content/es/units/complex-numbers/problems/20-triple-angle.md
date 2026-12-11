---
order: 20
difficulty: hard
lesson: 02-complex-plane
choices: ["-1","$-\\frac{23}{27}$","$-\\frac{1}{3}$","$\\frac{1}{27}$","1"]
answer: B
mistakes:
  A: "$\\cos 3\\theta = -1$ necesitaría $\\cos\\theta = \\frac{1}{2}$."
  C: "Eso es $-\\cos\\theta$. Usa $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$."
  D: "Eso es cos³ θ. La fórmula es 4cos³ θ − 3cos θ."
  E: "Eso necesitaría $\\cos\\theta = 1$."
verify: "toFraction(Math.cos(3 * Math.acos(1 / 3)))"
---

Si $\cos\theta = \frac{1}{3}$, ¿cuánto es $\cos 3\theta$?

## Hint

Usa De Moivre: la parte real de $(\cos\theta + i\sin\theta)^3$ es $\cos 3\theta$.

## Hint 2

Eso da $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$.

## Solution

**Paso 1.** $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$.

**Paso 2.** $4 \times \frac{1}{27} - 3 \times \frac{1}{3} = \frac{4}{27} - 1 = -\frac{23}{27}$.

**Respuesta: (B) $-\frac{23}{27}$**
