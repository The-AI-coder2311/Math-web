---
order: 19
difficulty: medium
from: trigonometry/02-identities
choices: ["$\\frac{1}{8}$","$\\frac{\\sqrt{3}}{8}$","$\\frac{1}{2}$","$\\frac{1}{4}$"]
answer: D
mistakes:
  A: "Revisa el ángulo doble: sin 150° = 1/2, así que el producto es la mitad de eso."
  B: "Eso usa $\\sin 150° = \\frac{\\sqrt{3}}{2}$. Es $\\frac{1}{2}$."
  C: "Eso es solo $\\sin 150°$. El producto es la mitad."
verify: "((t) => { const hits = [[\"1/8\", 1 / 8], [\"\\\\frac{\\\\sqrt{3}}{8}\", Math.sqrt(3) / 8], [\"1/2\", 1 / 2], [\"1/4\", 1 / 4]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.sin(75 * Math.PI / 180) * Math.cos(75 * Math.PI / 180))"
---

¿Cuánto es $\sin 75° \cos 75°$?

## Hint

$\sin A \cos A = \frac{1}{2}\sin 2A$.

## Hint 2

$2A = 150°$.

## Solution

$\sin 75° \cos 75° = \frac{1}{2}\sin 150° = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$.

**Respuesta: (D) $\frac{1}{4}$**
