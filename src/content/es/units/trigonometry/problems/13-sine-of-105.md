---
order: 13
difficulty: medium
lesson: 02-identities
choices: ["$\\frac{\\sqrt{6} - \\sqrt{2}}{4}$","$\\frac{\\sqrt{2}}{2}$","$\\frac{\\sqrt{3} + 1}{2}$","$\\frac{\\sqrt{6} + \\sqrt{2}}{2}$","$\\frac{\\sqrt{6} + \\sqrt{2}}{4}$"]
answer: E
mistakes:
  A: "Eso es $\\cos 75°$, o $\\sin 15°$. Revisa el signo en la fórmula de la suma."
  B: "Eso es $\\sin 45°$. Usa la fórmula de la suma con $60° + 45°$."
  C: "Eso es mayor que 1, y ningún seno es mayor que 1."
  D: "Eso es mayor que 1. Revisa los denominadores: cada producto lleva 2 × 2 = 4 abajo."
verify: "((t) => { const hits = [[\"\\\\frac{\\\\sqrt{6} - \\\\sqrt{2}}{4}\", (Math.sqrt(6) - Math.SQRT2) / 4], [\"\\\\frac{\\\\sqrt{2}}{2}\", Math.SQRT2 / 2], [\"\\\\frac{\\\\sqrt{3} + 1}{2}\", (Math.sqrt(3) + 1) / 2], [\"\\\\frac{\\\\sqrt{6} + \\\\sqrt{2}}{2}\", (Math.sqrt(6) + Math.SQRT2) / 2], [\"\\\\frac{\\\\sqrt{6} + \\\\sqrt{2}}{4}\", (Math.sqrt(6) + Math.SQRT2) / 4]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.sin(105 * Math.PI / 180))"
---

¿Cuánto es $\sin 105°$?

## Hint

Escribe $105° = 60° + 45°$.

## Hint 2

$\sin(A + B) = \sin A\cos B + \cos A\sin B$.

## Solution

**Paso 1.** $\sin 105° = \sin 60°\cos 45° + \cos 60°\sin 45°$.

**Paso 2.** Eso es $\frac{\sqrt{3}}{2} \cdot \frac{\sqrt{2}}{2} + \frac{1}{2} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{6} + \sqrt{2}}{4}$, más o menos 0.966.

**Respuesta: (E) $\frac{\sqrt{6} + \sqrt{2}}{4}$**
