---
order: 5
difficulty: medium
lesson: 01-imaginary-unit
choices: ["$1 + 3i$","$2 + 3i$","$3 + i$","$3 + 3i$","$4 - 2i$"]
answer: A
mistakes:
  B: "Revisa la parte real: 4 + 2i² = 4 − 2 = 2, y luego divide entre 2."
  C: "Tal vez intercambiaste las partes real e imaginaria."
  D: "Revisa la parte real. El término 2i × i = 2i² es −2."
  E: "Multiplica numerador y denominador por 1 + i, el conjugado del denominador."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(((p, q) => { const d = q[0] ** 2 + q[1] ** 2; return [(p[0] * q[0] + p[1] * q[1]) / d, (p[1] * q[0] - p[0] * q[1]) / d]; })([4, 2], [1, -1]))"
---

¿Cuánto es $\frac{4 + 2i}{1 - i}$?

## Hint

Multiplica numerador y denominador por el conjugado del denominador.

## Hint 2

$(1 - i)(1 + i) = 2$, y $(4 + 2i)(1 + i) = 4 + 4i + 2i + 2i^2$.

## Solution

**Paso 1.** Multiplica numerador y denominador por $1 + i$. El denominador queda $1 + 1 = 2$.

**Paso 2.** El numerador es $4 + 6i + 2i^2 = 2 + 6i$.

**Paso 3.** $\frac{2 + 6i}{2} = 1 + 3i$. Comprueba: $(1 + 3i)(1 - i) = 1 - i + 3i - 3i^2 = 4 + 2i$.

**Respuesta: (A) $1 + 3i$**
