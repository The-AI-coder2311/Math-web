---
order: 1
difficulty: easy
lesson: 01-imaginary-unit
choices: ["$1$","$i$","$-1$","$-i$"]
answer: D
mistakes:
  A: "Eso requeriría que 2027 fuera múltiplo de 4. Encuentra su residuo."
  B: "Esa es la respuesta para residuo 1. Divide otra vez 2027 entre 4."
  C: "Esa es la respuesta para residuo 2."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod(Array(2027).fill([0, 1])))"
---

¿Cuánto es $i^{2027}$?

## Hint

Las potencias de $i$ se repiten cada 4 pasos: $i, -1, -i, 1$.

## Hint 2

Encuentra el residuo de dividir 2027 entre 4.

## Solution

**Paso 1.** $2027 = 4 \times 506 + 3$, así que $i^{2027} = i^3$.

**Paso 2.** $i^3 = -i$.

**Respuesta: (D) $-i$**
