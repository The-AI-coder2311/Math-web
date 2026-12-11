---
order: 18
difficulty: hard
lesson: 02-complex-plane
choices: ["$-4$","$4$","$-4i$","$4i$","$32i$"]
answer: B
mistakes:
  A: "Revisa el ángulo: 450° − (−270°) = 720°, un número entero de vueltas."
  C: "Revisa el ángulo de 1 − i. Es −45°, así que dividir suma 6 × 45°."
  D: "Revisa otra vez el ángulo: dividir resta ángulos, y el resultado es múltiplo de 360°."
  E: "Ese es solo el numerador. Divide entre el denominador, cuya longitud es 8."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(((p, q) => { const d = q[0] ** 2 + q[1] ** 2; return [(p[0] * q[0] + p[1] * q[1]) / d, (p[1] * q[0] - p[0] * q[1]) / d]; })(cprod(Array(10).fill([1, 1])), cprod(Array(6).fill([1, -1]))))"
---

¿Cuánto es $\frac{(1 + i)^{10}}{(1 - i)^6}$?

## Hint

Dividir divide las longitudes y resta los ángulos.

## Hint 2

$1 + i$ tiene ángulo $45°$ y $1 - i$ tiene ángulo $-45°$. Los dos tienen longitud $\sqrt{2}$.

## Solution

**Paso 1.** Longitudes: $\frac{(\sqrt{2})^{10}}{(\sqrt{2})^6} = (\sqrt{2})^4 = 4$.

**Paso 2.** Ángulos: $10 \times 45° - 6 \times (-45°) = 720°$, un número entero de vueltas.

**Paso 3.** Así que el resultado es 4.

**Respuesta: (B) $4$**
