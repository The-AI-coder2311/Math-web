---
order: 26
difficulty: medium
lesson: 03-law-of-sines-cosines
choices: ["$2\\sqrt{2}$","$2\\sqrt{6}$","$4\\sqrt{2}$","$4\\sqrt{3}$","$8$"]
answer: C
mistakes:
  A: "Eso divide al revés. El ángulo mayor tiene el lado mayor."
  B: "Eso usa $\\sin 60°$. El ángulo $B$ mide $45°$."
  D: "Eso usa $\\sin 60°$ para el ángulo $B$. Mide $45°$."
  E: "Eso trata sin 45° como 1. Es √2/2."
verify: "((t) => { const hits = [[\"2\\\\sqrt{2}\", 2 * Math.SQRT2], [\"2\\\\sqrt{6}\", 2 * Math.sqrt(6)], [\"4\\\\sqrt{2}\", 4 * Math.SQRT2], [\"4\\\\sqrt{3}\", 4 * Math.sqrt(3)], [\"8\", 8]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(4 * Math.sin(45 * Math.PI / 180) / Math.sin(30 * Math.PI / 180))"
---

En el triángulo $ABC$, el ángulo $A = 30°$, el ángulo $B = 45°$, y el lado frente a $A$ mide 4. ¿Cuánto mide el lado frente a $B$?

## Hint

Usa $\frac{a}{\sin A} = \frac{b}{\sin B}$.

## Hint 2

$b = \frac{4\sin 45°}{\sin 30°}$.

## Solution

**Paso 1.** $b = \frac{4 \times \frac{\sqrt{2}}{2}}{\frac{1}{2}} = 4\sqrt{2}$.

**Comprueba:** el ángulo en $B$ es mayor que el ángulo en $A$, y $4\sqrt{2} > 4$, como debe ser.

**Respuesta: (C) $4\sqrt{2}$**
