---
order: 4
difficulty: easy
lesson: 01-imaginary-unit
choices: ["$0$","$2$","$1 + 2i$","$2 + 2i$","$2i$"]
answer: E
mistakes:
  A: "Solo se cancelan el 1 y el i². El término del medio, 2i, se queda."
  B: "Eso trata $i^2$ como $+1$."
  C: "Olvidaste cambiar $i^2$ por $-1$, lo que cancela el 1."
  D: "Eso duplica 1 + i. Elevar al cuadrado lo multiplica por sí mismo."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod([[1, 1], [1, 1]]))"
---

¿Cuánto es $(1 + i)^2$?

## Hint

$(a + b)^2 = a^2 + 2ab + b^2$.

## Hint 2

$1 + 2i + i^2$.

## Solution

**Paso 1.** $(1 + i)^2 = 1 + 2i + i^2$.

**Paso 2.** $1 + i^2 = 0$, así que el resultado es $2i$.

**Respuesta: (E) $2i$**
