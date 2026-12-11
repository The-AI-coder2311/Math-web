---
order: 26
difficulty: medium
lesson: 03-building-new-polynomials
choices: ["$2x^2 + 7x + 3$","$3x^2 + 7x + 2$","$2x^2 - 7x + 3$","$x^2 - 7x + 6$","$3x^2 - 7x + 2$"]
answer: E
mistakes:
  A: "Los signos no cambian al voltear las raíces. Invierte los coeficientes."
  B: "Revisa el signo del medio. Al invertir, el −7 se queda."
  C: "Ese es el polinomio original. Invierte sus coeficientes."
  D: "Las nuevas raíces multiplican 2/3, pero las de este multiplican 6."
verify: "(() => { const a = 2, b = -7, c = 3; return c + \"x^2 - \" + -b + \"x + \" + a; })()"
---

¿Qué polinomio tiene como raíces los recíprocos de las raíces de $2x^2 - 7x + 3$?

## Hint

Sustituye $\frac{1}{x}$ y multiplica todo por $x^2$.

## Hint 2

Los coeficientes salen en orden inverso.

## Solution

**Paso 1.** $2\left(\frac{1}{x}\right)^2 - 7 \times \frac{1}{x} + 3 = 0$. Multiplica por $x^2$: $2 - 7x + 3x^2 = 0$.

**Paso 2.** Así que el polinomio es $3x^2 - 7x + 2$.

**Comprueba:** las raíces originales son 3 y $\frac{1}{2}$, y el polinomio nuevo tiene raíces $\frac{1}{3}$ y 2.

**Respuesta: (E) $3x^2 - 7x + 2$**
