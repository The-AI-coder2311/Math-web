---
order: 2
difficulty: easy
lesson: 01-unit-circle
choices: ["$-\\frac{\\sqrt{3}}{2}$","$-\\frac{\\sqrt{2}}{2}$","$-\\frac{1}{2}$","$\\frac{1}{2}$","$\\frac{\\sqrt{2}}{2}$"]
answer: B
mistakes:
  A: "El ángulo de referencia es 45°, no 30°."
  C: "El ángulo de referencia es 45°, no 60°."
  D: "Revisa el ángulo de referencia y el signo."
  E: "El coseno es negativo en el segundo cuadrante."
verify: "((t) => { const hits = [[\"-\\\\frac{\\\\sqrt{3}}{2}\", -Math.sqrt(3) / 2], [\"-\\\\frac{\\\\sqrt{2}}{2}\", -Math.SQRT2 / 2], [\"-1/2\", -1 / 2], [\"1/2\", 1 / 2], [\"\\\\frac{\\\\sqrt{2}}{2}\", Math.SQRT2 / 2]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.cos(135 * Math.PI / 180))"
---

¿Cuánto es $\cos 135°$?

## Hint

Busca el ángulo de referencia y el cuadrante.

## Hint 2

A $135°$ le faltan $45°$ para $180°$; está en el segundo cuadrante.

## Solution

**Paso 1.** El ángulo de referencia es $180° - 135° = 45°$, y $\cos 45° = \frac{\sqrt{2}}{2}$.

**Paso 2.** En el segundo cuadrante el coseno es negativo. Así que $\cos 135° = -\frac{\sqrt{2}}{2}$.

**Respuesta: (B) $-\frac{\sqrt{2}}{2}$**
