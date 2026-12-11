---
order: 15
difficulty: medium
lesson: 02-identities
choices: ["$\\frac{1}{8}$","$\\frac{1}{2}$","$\\frac{3}{4}$","$\\frac{7}{8}$","$\\frac{15}{16}$"]
answer: D
mistakes:
  A: "Eso es 2 sin² A. La fórmula es 1 − 2 sin² A."
  B: "Eso es 2 sin A. Usa cos 2A = 1 − 2 sin² A."
  C: "Eso es 1 − sin A. La fórmula eleva sin A al cuadrado."
  E: "Eso es $\\cos^2 A$. Quieres $\\cos 2A$."
verify: "toFraction(Math.cos(2 * Math.asin(1 / 4)))"
---

Si $\sin A = \frac{1}{4}$, ¿cuánto es $\cos 2A$?

## Hint

Elige la forma de $\cos 2A$ que use solo $\sin A$.

## Hint 2

$\cos 2A = 1 - 2\sin^2 A$.

## Solution

**Paso 1.** $\cos 2A = 1 - 2\sin^2 A = 1 - 2 \times \frac{1}{16}$.

**Paso 2.** Eso es $1 - \frac{1}{8} = \frac{7}{8}$.

**Respuesta: (D) $\frac{7}{8}$**
