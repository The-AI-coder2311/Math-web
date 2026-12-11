---
order: 11
difficulty: easy
lesson: 02-identities
choices: ["$\\frac{1}{4}$","$\\frac{1}{2}$","$\\frac{\\sqrt{2}}{2}$","$\\frac{\\sqrt{3}}{2}$","$1$"]
answer: B
mistakes:
  A: "Eso es $\\sin 15°\\cos 15°$ sin el 2."
  C: "Eso es $\\sin 45°$. El doble de $15°$ es $30°$."
  D: "Eso es $\\cos 30°$. La fórmula $2\\sin A\\cos A$ da un seno."
  E: "Revisa el ángulo: 2 × 15° = 30°."
verify: "((t) => { const hits = [[\"1/4\", 1 / 4], [\"1/2\", 1 / 2], [\"\\\\frac{\\\\sqrt{2}}{2}\", Math.SQRT2 / 2], [\"\\\\frac{\\\\sqrt{3}}{2}\", Math.sqrt(3) / 2], [\"1\", 1]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(2 * Math.sin(15 * Math.PI / 180) * Math.cos(15 * Math.PI / 180))"
---

¿Cuánto es $2\sin 15°\cos 15°$?

## Hint

Usa $\sin 2A = 2\sin A\cos A$.

## Hint 2

Aquí $2A = 30°$.

## Solution

**Paso 1.** $2\sin 15°\cos 15° = \sin 30°$.

**Paso 2.** $\sin 30° = \frac{1}{2}$.

**Respuesta: (B) $\frac{1}{2}$**
