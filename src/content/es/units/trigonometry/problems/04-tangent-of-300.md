---
order: 4
difficulty: easy
lesson: 01-unit-circle
choices: ["$-\\sqrt{3}$","$-\\frac{\\sqrt{3}}{3}$","$\\frac{\\sqrt{3}}{3}$","$\\sqrt{3}$"]
answer: A
mistakes:
  B: "Eso es $\\tan(-30°)$. El ángulo de referencia de $300°$ es $60°$."
  C: "Revisa el ángulo de referencia y el signo. La tangente es negativa en el cuarto cuadrante."
  D: "La tangente es negativa en el cuarto cuadrante, donde seno y coseno tienen signos opuestos."
verify: "((t) => { const hits = [[\"-\\\\sqrt{3}\", -Math.sqrt(3)], [\"-\\\\frac{\\\\sqrt{3}}{3}\", -Math.sqrt(3) / 3], [\"\\\\frac{\\\\sqrt{3}}{3}\", Math.sqrt(3) / 3], [\"\\\\sqrt{3}\", Math.sqrt(3)]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.tan(300 * Math.PI / 180))"
---

¿Cuánto es $\tan 300°$?

## Hint

A $300°$ le faltan $60°$ para $360°$; está en el cuarto cuadrante.

## Hint 2

$\tan 60° = \sqrt{3}$. ¿Qué signo tiene la tangente en el cuarto cuadrante?

## Solution

**Paso 1.** El punto de $300°$ es $\left(\frac{1}{2}, -\frac{\sqrt{3}}{2}\right)$.

**Paso 2.** $\tan 300° = \frac{-\sqrt{3}/2}{1/2} = -\sqrt{3}$.

**Respuesta: (A) $-\sqrt{3}$**
