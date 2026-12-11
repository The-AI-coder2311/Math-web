---
order: 15
difficulty: medium
lesson: 02-complex-plane
choices: ["$-64$","$-32$","$32i$","$64$","$64i$"]
answer: A
mistakes:
  B: "Revisa la longitud: |√3 + i| = 2, y 2⁶ = 64."
  C: "Revisa la longitud y el ángulo: 2⁶ = 64, y 6 × 30° = 180°."
  D: "Revisa el ángulo: 6 × 30° = 180°, que apunta a la izquierda."
  E: "Revisa el ángulo: 6 × 30° = 180°, no 90°."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod(Array(6).fill([Math.sqrt(3), 1])))"
---

¿Cuánto es $(\sqrt{3} + i)^6$?

## Hint

Encuentra la longitud y el ángulo de $\sqrt{3} + i$.

## Hint 2

Longitud $\sqrt{3 + 1} = 2$, ángulo $30°$.

## Solution

**Paso 1.** $\sqrt{3} + i$ tiene longitud 2 y ángulo $30°$.

**Paso 2.** La sexta potencia tiene longitud $2^6 = 64$ y ángulo $180°$, que es $-64$.

**Respuesta: (A) $-64$**
