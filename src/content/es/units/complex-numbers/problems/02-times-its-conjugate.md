---
order: 2
difficulty: easy
lesson: 01-imaginary-unit
choices: ["$-5$","$5$","$4 + 9i$","$4 - 9i$","$13$"]
answer: E
mistakes:
  A: "Eso usa $i^2 = +1$. Como $i^2 = -1$, el término $-9i^2$ es $+9$."
  B: "Revisa el signo del último término: −(3i)(3i) = −9i² = +9."
  C: "Eso eleva cada parte al cuadrado por separado. Desarrolla el producto: los términos del medio se cancelan."
  D: "Los términos del medio, +6i y −6i, se cancelan. La respuesta es un número real."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod([[2, 3], [2, -3]]))"
---

¿Cuánto es $(2 + 3i)(2 - 3i)$?

## Hint

Es una diferencia de cuadrados.

## Hint 2

$(2 + 3i)(2 - 3i) = 4 - 9i^2$.

## Solution

**Paso 1.** $(2 + 3i)(2 - 3i) = 4 - (3i)^2 = 4 - 9i^2$.

**Paso 2.** Como $i^2 = -1$, eso es $4 + 9 = 13$.

**Respuesta: (E) $13$**
