---
order: 14
difficulty: medium
lesson: 02-complex-plane
choices: ["$-16$","$8$","$16$","$16i$","$256$"]
answer: C
mistakes:
  A: "Revisa el ángulo: 8 × 45° = 360°, que apunta sobre el eje real positivo."
  B: "Revisa la longitud: (√2)⁸ = 2⁴ = 16."
  D: "Revisa el ángulo: 8 × 45° es una vuelta completa, así que el resultado es un número real positivo."
  E: "Eso es 2⁸. La longitud de 1 + i es √2, no 2."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod(Array(8).fill([1, 1])))"
---

¿Cuánto es $(1 + i)^8$?

## Hint

$1 + i$ tiene longitud $\sqrt{2}$ y ángulo $45°$.

## Hint 2

La octava potencia tiene longitud $(\sqrt{2})^8$ y ángulo $8 \times 45°$.

## Solution

**Paso 1.** La longitud es $(\sqrt{2})^8 = 16$ y el ángulo es $360°$.

**Paso 2.** Así que $(1 + i)^8 = 16$.

**Respuesta: (C) $16$**

## Another way

$(1 + i)^2 = 2i$, así que $(1 + i)^8 = (2i)^4 = 16i^4 = 16$.
