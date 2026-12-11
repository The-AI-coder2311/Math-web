---
order: 22
difficulty: easy
lesson: 03-law-of-sines-cosines
choices: ["$6$","$6\\sqrt{2}$","$12$","$12\\sqrt{2}$","$24$"]
answer: B
mistakes:
  A: "Esa es la mitad de 12. Usa 12 ÷ sin 45° = 2R."
  C: "Eso trata sin 45° como 1/2. Es √2/2."
  D: "Eso es $2R$. El radio es la mitad."
  E: "Revisa sin 45°. Es más o menos 0.707, no 1/4."
verify: "((t) => { const hits = [[\"6\", 6], [\"6\\\\sqrt{2}\", 6 * Math.SQRT2], [\"12\", 12], [\"12\\\\sqrt{2}\", 12 * Math.SQRT2], [\"24\", 24]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(12 / Math.sin(45 * Math.PI / 180) / 2)"
---

En un triángulo, el lado frente a un ángulo de $45°$ mide 12. ¿Cuál es el radio del círculo que pasa por las tres esquinas?

## Hint

Usa la Ley de los Senos: $\frac{a}{\sin A} = 2R$.

## Hint 2

$\frac{12}{\sin 45°} = \frac{12}{\sqrt{2}/2} = 12\sqrt{2}$.

## Solution

**Paso 1.** $2R = \frac{12}{\sin 45°} = 12\sqrt{2}$.

**Paso 2.** Así que $R = 6\sqrt{2}$.

**Respuesta: (B) $6\sqrt{2}$**
