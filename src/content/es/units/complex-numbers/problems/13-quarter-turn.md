---
order: 13
difficulty: easy
lesson: 02-complex-plane
choices: ["$2 - 5i$","$-2 + 5i$","$5 - 2i$","$-5 + 2i$","$-5 - 2i$"]
answer: D
mistakes:
  A: "Ese es el conjugado, un reflejo, no un giro."
  B: "Eso da media vuelta y refleja el punto. Desarrolla i(2 + 5i)."
  C: "Eso gira en el sentido de las manecillas. Multiplicar por i gira en sentido contrario."
  E: "Revisa el término $5i \\cdot i = 5i^2 = -5$, y $2 \\cdot i = 2i$."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod([[0, 1], [2, 5]]))"
---

El punto $2 + 5i$ se multiplica por $i$. ¿Dónde queda?

## Hint

Multiplicar por $i$ gira un punto un cuarto de vuelta en sentido contrario a las manecillas.

## Hint 2

$i(2 + 5i) = 2i + 5i^2$.

## Solution

**Paso 1.** $i(2 + 5i) = 2i + 5i^2 = -5 + 2i$.

**Comprueba:** el punto $(2, 5)$ girado un cuarto de vuelta en sentido contrario a las manecillas queda en $(-5, 2)$.

**Respuesta: (D) $-5 + 2i$**
