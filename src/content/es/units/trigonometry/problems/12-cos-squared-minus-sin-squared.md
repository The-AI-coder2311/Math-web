---
order: 12
difficulty: easy
lesson: 02-identities
choices: ["$\\frac{1}{2}$","$\\frac{\\sqrt{2}}{2}$","$\\frac{\\sqrt{3}}{2}$","$1$","$\\sqrt{3}$"]
answer: C
mistakes:
  A: "Eso es $\\sin 30°$. La expresión es $\\cos 30°$."
  B: "Revisa el ángulo: 2 × 15° = 30°, no 45°."
  D: "Eso es $\\cos^2 15° + \\sin^2 15°$. Aquí se restan."
  E: "Eso es $\\tan 60°$."
verify: "((t) => { const hits = [[\"1/2\", 1 / 2], [\"\\\\frac{\\\\sqrt{2}}{2}\", Math.SQRT2 / 2], [\"\\\\frac{\\\\sqrt{3}}{2}\", Math.sqrt(3) / 2], [\"1\", 1], [\"\\\\sqrt{3}\", Math.sqrt(3)]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.cos(15 * Math.PI / 180) ** 2 - Math.sin(15 * Math.PI / 180) ** 2)"
---

¿Cuánto es $\cos^2 15° - \sin^2 15°$?

## Hint

Es una de las formas de $\cos 2A$.

## Hint 2

$\cos^2 A - \sin^2 A = \cos 2A$ con $A = 15°$.

## Solution

**Paso 1.** $\cos^2 15° - \sin^2 15° = \cos 30°$.

**Paso 2.** $\cos 30° = \frac{\sqrt{3}}{2}$.

**Respuesta: (C) $\frac{\sqrt{3}}{2}$**
