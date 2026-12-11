---
order: 11
difficulty: easy
lesson: 02-vieta-any-degree
choices: ["-4","-2","2","4","8"]
answer: D
mistakes:
  A: "Revisa el signo. La suma es menos el segundo coeficiente, dividido entre el primero: −(−8) ÷ 2."
  B: "Revisa el segundo coeficiente. Es −8, y la suma es 8 ÷ 2."
  C: "Divide −(−8) entre el coeficiente principal, 2."
  E: "Divide entre el coeficiente principal, 2."
verify: "Math.round(sum(roots([2, -8, 3, -5]).map((z) => z[0])))"
---

¿Cuánto suman las raíces de $2x^3 - 8x^2 + 3x - 5$?

## Hint

Con coeficiente principal $a$, las raíces suman $-\frac{b}{a}$.

## Hint 2

Aquí $a = 2$ y $b = -8$.

## Solution

**Paso 1.** La suma es $-\frac{b}{a} = -\frac{-8}{2}$.

**Paso 2.** Eso es 4.

**Respuesta: (D) 4**
