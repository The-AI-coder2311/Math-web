---
order: 7
difficulty: medium
lesson: 01-imaginary-unit
choices: ["$0$","$-1$","$i$","$-1 + i$","$1 + i$"]
answer: D
mistakes:
  A: "Los bloques completos de cuatro suman 0, pero 50 no es múltiplo de 4. Sobran dos términos."
  B: "Eso es solo $i^{50}$. Suma también $i^{49}$."
  C: "Eso es solo $i^{49}$. Suma también $i^{50} = -1$."
  E: "Revisa $i^{50}$. Su exponente deja residuo 2, así que es $-1$."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(range(1, 50).reduce((acc, k) => { const p = cprod(Array(k).fill([0, 1])); return [acc[0] + p[0], acc[1] + p[1]]; }, [0, 0]))"
---

¿Cuánto es $i + i^2 + i^3 + \cdots + i^{50}$?

## Hint

Agrupa los términos en bloques de cuatro. Cada bloque suma 0.

## Hint 2

Los primeros 48 términos forman 12 bloques. Sobran $i^{49} + i^{50}$.

## Solution

**Paso 1.** Cada bloque $i + i^2 + i^3 + i^4 = 0$, y los primeros 48 términos forman 12 bloques.

**Paso 2.** Sobran $i^{49} + i^{50} = i + (-1) = -1 + i$.

**Respuesta: (D) $-1 + i$**
