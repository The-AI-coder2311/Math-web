---
order: 3
difficulty: easy
lesson: 01-imaginary-unit
choices: ["$1 + 5i$","$3 - 2i$","$5 + 7i$","$1 + 7i$","$5 + 5i$"]
answer: E
mistakes:
  A: "Eso trata $-2i^2$ como $-2$. Como $i^2 = -1$, es $+2$."
  B: "Eso multiplica las partes reales y las imaginarias por separado. Desarrolla los cuatro productos."
  C: "Revisa los términos del medio: $-i + 6i = 5i$."
  D: "Revisa los dos: los términos del medio dan $5i$, y $-2i^2 = +2$."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod([[1, 2], [3, -1]]))"
---

¿Cuánto es $(1 + 2i)(3 - i)$?

## Hint

Desarrolla como cualquier producto de dos términos y luego cambia $i^2$ por $-1$.

## Hint 2

$3 - i + 6i - 2i^2$.

## Solution

**Paso 1.** $(1 + 2i)(3 - i) = 3 - i + 6i - 2i^2$.

**Paso 2.** $-2i^2 = 2$, así que el resultado es $5 + 5i$.

**Respuesta: (E) $5 + 5i$**
