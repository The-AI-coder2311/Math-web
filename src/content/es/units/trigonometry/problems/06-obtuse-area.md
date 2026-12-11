---
order: 6
difficulty: medium
lesson: 01-unit-circle
choices: ["9","18","$18\\sqrt{3}$","36","72"]
answer: B
mistakes:
  A: "Tal vez dividiste entre 2 de más. El área es $\\frac{1}{2} \\times 8 \\times 9 \\times \\sin 150°$."
  C: "Eso usa $\\sin 150° = \\frac{\\sqrt{3}}{2}$. El ángulo de referencia es $30°$, así que es $\\frac{1}{2}$."
  D: "Tal vez usaste sin 150° = 1. Es 1/2."
  E: "Eso es 8 × 9. La fórmula tiene dos factores de 1/2 aquí: uno de la fórmula y otro del seno."
verify: "Math.round(0.5 * 8 * 9 * Math.sin(150 * Math.PI / 180))"
---

Un triángulo tiene lados de longitud 8 y 9 con un ángulo de $150°$ entre ellos. ¿Cuál es su área?

## Hint

Área $= \frac{1}{2}ab\sin C$.

## Hint 2

$\sin 150° = \sin 30° = \frac{1}{2}$.

## Solution

**Paso 1.** $\sin 150° = \frac{1}{2}$.

**Paso 2.** Área $= \frac{1}{2} \times 8 \times 9 \times \frac{1}{2} = 18$.

**Respuesta: (B) 18**
