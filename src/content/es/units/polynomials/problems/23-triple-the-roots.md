---
order: 23
difficulty: easy
lesson: 03-building-new-polynomials
choices: ["$x^2 + 2x - 45$","$x^2 + 6x - 15$","$3x^2 + 6x - 15$","$x^2 - 6x - 45$","$x^2 + 6x - 45$"]
answer: E
mistakes:
  A: "La suma de las raíces también se triplica, así que el coeficiente de x cambia."
  B: "El producto de las raíces se multiplica por 9, no por 3."
  C: "Ese es 3 veces el polinomio original. Tiene las mismas raíces, no triplicadas."
  D: "Revisa el signo. Las nuevas raíces suman 3 × (−2) = −6, así que el coeficiente de x es +6."
verify: "(() => { const s = -2, p = -5; return \"x^2 + \" + (-3 * s) + \"x - \" + (-9 * p); })()"
---

Sean $r$ y $s$ las raíces de $x^2 + 2x - 5$. ¿Qué polinomio tiene raíces $3r$ y $3s$?

## Hint

Sustituye $\frac{x}{3}$ en lugar de $x$ y quita las fracciones.

## Hint 2

O usa Vieta: las nuevas raíces suman $3(r + s)$ y multiplican $9rs$.

## Solution

**Paso 1.** Las nuevas raíces suman $3 \times (-2) = -6$ y multiplican $9 \times (-5) = -45$.

**Paso 2.** Un cuadrático con esa suma y ese producto es $x^2 + 6x - 45$.

**Respuesta: (E) $x^2 + 6x - 45$**
