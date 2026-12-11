---
order: 3
difficulty: easy
lesson: 01-unit-circle
choices: ["$-1$","$-\\frac{\\sqrt{3}}{2}$","$-\\frac{1}{2}$","$\\frac{1}{2}$","$\\frac{\\sqrt{3}}{2}$"]
answer: C
mistakes:
  A: "Eso es $\\sin 270°$."
  B: "El ángulo de referencia es 30°, así que usa el cateto corto, 1/2."
  D: "El seno es negativo en el tercer cuadrante."
  E: "Revisa el signo y el ángulo de referencia."
verify: "((t) => { const hits = [[\"-1\", -1], [\"-\\\\frac{\\\\sqrt{3}}{2}\", -Math.sqrt(3) / 2], [\"-1/2\", -1 / 2], [\"1/2\", 1 / 2], [\"\\\\frac{\\\\sqrt{3}}{2}\", Math.sqrt(3) / 2]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.sin(210 * Math.PI / 180))"
---

¿Cuánto es $\sin 210°$?

## Hint

$210°$ está $30°$ después de $180°$.

## Hint 2

En el tercer cuadrante, seno y coseno son negativos.

## Solution

**Paso 1.** El ángulo de referencia es $30°$, y $\sin 30° = \frac{1}{2}$.

**Paso 2.** En el tercer cuadrante el seno es negativo, así que $\sin 210° = -\frac{1}{2}$.

**Respuesta: (C) $-\frac{1}{2}$**
