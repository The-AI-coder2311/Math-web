---
order: 19
difficulty: hard
lesson: 02-identities
choices: ["$\\frac{1}{4}$","$\\frac{\\sqrt{5} - 1}{4}$","$\\frac{\\sqrt{5}}{4}$","$\\frac{\\sqrt{5} + 1}{4}$","$\\frac{1}{2}$"]
answer: E
mistakes:
  A: "Ese es el producto $\\cos 36°\\cos 72°$, no la diferencia."
  B: "Eso es solo $\\cos 72°$."
  C: "Esa es la mitad de la suma de los dos cosenos. Encuentra la diferencia."
  D: "Eso es solo $\\cos 36°$."
verify: "((t) => { const hits = [[\"1/4\", 1 / 4], [\"\\\\frac{\\\\sqrt{5} - 1}{4}\", (Math.sqrt(5) - 1) / 4], [\"\\\\frac{\\\\sqrt{5}}{4}\", Math.sqrt(5) / 4], [\"\\\\frac{\\\\sqrt{5} + 1}{4}\", (Math.sqrt(5) + 1) / 4], [\"1/2\", 1 / 2]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.cos(36 * Math.PI / 180) - Math.cos(72 * Math.PI / 180))"
---

¿Cuánto es $\cos 36° - \cos 72°$?

## Hint

Multiplica la diferencia por la suma $\cos 36° + \cos 72°$.

## Hint 2

Usa $\cos^2 A = \frac{1 + \cos 2A}{2}$, y fíjate que $\cos 144° = -\cos 36°$.

## Solution

**Paso 1.** $(\cos 36° - \cos 72°)(\cos 36° + \cos 72°) = \cos^2 36° - \cos^2 72°$.

**Paso 2.** Con $\cos^2 A = \frac{1 + \cos 2A}{2}$: $\cos^2 36° = \frac{1 + \cos 72°}{2}$ y $\cos^2 72° = \frac{1 + \cos 144°}{2} = \frac{1 - \cos 36°}{2}$.

**Paso 3.** La diferencia de cuadrados es $\frac{\cos 72° + \cos 36°}{2}$. Divide ambos lados entre $\cos 36° + \cos 72°$, que no es 0, y queda $\cos 36° - \cos 72° = \frac{1}{2}$.

**Respuesta: (E) $\frac{1}{2}$**
