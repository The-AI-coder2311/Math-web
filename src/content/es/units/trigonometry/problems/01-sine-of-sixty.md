---
order: 1
difficulty: easy
lesson: 01-unit-circle
choices: ["$\\frac{1}{2}$","$\\frac{\\sqrt{2}}{2}$","$\\frac{\\sqrt{3}}{2}$","$1$","$\\sqrt{3}$"]
answer: C
mistakes:
  A: "Eso es $\\sin 30°$, el lado corto entre la hipotenusa."
  B: "Eso es $\\sin 45°$."
  D: "Eso es $\\sin 90°$."
  E: "Eso es $\\tan 60°$."
verify: "((t) => { const hits = [[\"1/2\", 1 / 2], [\"\\\\frac{\\\\sqrt{2}}{2}\", Math.SQRT2 / 2], [\"\\\\frac{\\\\sqrt{3}}{2}\", Math.sqrt(3) / 2], [\"1\", 1], [\"\\\\sqrt{3}\", Math.sqrt(3)]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.sin(60 * Math.PI / 180))"
---

¿Cuánto es $\sin 60°$?

## Hint

Usa el triángulo de 30°-60°-90° con hipotenusa 1.

## Hint 2

En ese triángulo, el lado frente a $60°$ es el cateto largo, $\frac{\sqrt{3}}{2}$.

## Solution

**Paso 1.** En un triángulo de 30°-60°-90° con hipotenusa 1, los catetos miden $\frac{1}{2}$ (frente a $30°$) y $\frac{\sqrt{3}}{2}$ (frente a $60°$).

**Paso 2.** Así que $\sin 60° = \frac{\sqrt{3}}{2}$.

**Respuesta: (C) $\frac{\sqrt{3}}{2}$**
