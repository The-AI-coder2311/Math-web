---
order: 4
difficulty: easy
from: trigonometry/01-unit-circle
choices: ["$-\\frac{\\sqrt{3}}{2}$","$-\\frac{1}{2}$","$\\frac{1}{2}$","$\\frac{\\sqrt{3}}{2}$"]
answer: B
mistakes:
  A: "El ángulo de referencia es $60°$, así que usa $\\frac{1}{2}$, no $\\frac{\\sqrt{3}}{2}$."
  C: "El coseno es negativo en el tercer cuadrante."
  D: "Revisa el ángulo de referencia y el signo."
verify: "((t) => { const hits = [[\"-\\\\frac{\\\\sqrt{3}}{2}\", -Math.sqrt(3) / 2], [\"-1/2\", -1 / 2], [\"1/2\", 1 / 2], [\"\\\\frac{\\\\sqrt{3}}{2}\", Math.sqrt(3) / 2]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.cos(240 * Math.PI / 180))"
---

¿Cuánto es $\cos 240°$?

## Hint

$240°$ está $60°$ después de $180°$.

## Hint 2

En el tercer cuadrante, el coseno es negativo.

## Solution

El ángulo de referencia es $60°$, y $\cos 60° = \frac{1}{2}$. En el tercer cuadrante el coseno es negativo, así que $\cos 240° = -\frac{1}{2}$.

**Respuesta: (B) $-\frac{1}{2}$**
