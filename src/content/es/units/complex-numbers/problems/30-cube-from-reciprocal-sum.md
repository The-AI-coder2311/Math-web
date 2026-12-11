---
order: 30
difficulty: hard
lesson: 03-roots-of-unity
choices: ["$-1$","$0$","$1$","$i$","$-i$"]
answer: A
mistakes:
  B: "$z$ no es 0 (tiene recíproco), así que $z^3$ no es 0."
  C: "Revisa la factorización: $(z + 1)(z^2 - z + 1) = z^3 + 1$."
  D: "$z^3$ sale real. Multiplica $z^2 - z + 1 = 0$ por $z + 1$."
  E: "$z^3$ sale real. Multiplica $z^2 - z + 1 = 0$ por $z + 1$."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod(Array(3).fill(roots([1, -1, 1])[0])))"
---

Un número complejo $z$ cumple $z + \frac{1}{z} = 1$. ¿Cuánto es $z^3$?

## Hint

Multiplica ambos lados por $z$ para obtener $z^2 - z + 1 = 0$.

## Hint 2

Multiplica por $z + 1$: $(z + 1)(z^2 - z + 1) = z^3 + 1$.

## Solution

**Paso 1.** $z^2 - z + 1 = 0$.

**Paso 2.** Multiplicar por $z + 1$ da $z^3 + 1 = 0$, así que $z^3 = -1$.

Así que $z$ es una raíz sexta de la unidad, en el ángulo $60°$ o $-60°$.

**Respuesta: (A) $-1$**
