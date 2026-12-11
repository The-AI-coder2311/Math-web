---
order: 14
difficulty: medium
lesson: 02-vieta-any-degree
choices: ["$-\\frac{2}{3}$","$-\\frac{1}{6}$","$\\frac{1}{6}$","$\\frac{2}{3}$","4"]
answer: B
mistakes:
  A: "Revisa el numerador. Es la suma por parejas, 1, no la suma de las raíces, 4."
  C: "Revisa el signo del producto. En este cúbico es −6."
  D: "Eso usa la suma de las raíces sobre el producto, con un error de signo. Arriba va la suma por parejas."
  E: "Esa es la suma de las raíces, no de sus recíprocos."
verify: "toFraction(sum(range(-20, 20).filter((x) => x ** 3 - 4 * x ** 2 + x + 6 === 0).map((x) => 1 / x)))"
---

Sean $r$, $s$ y $t$ las raíces de $x^3 - 4x^2 + x + 6$. ¿Cuánto es $\frac{1}{r} + \frac{1}{s} + \frac{1}{t}$?

## Hint

Junta las fracciones con un denominador común.

## Hint 2

$\frac{1}{r} + \frac{1}{s} + \frac{1}{t} = \frac{rs + st + tr}{rst}$.

## Solution

**Paso 1.** Por Vieta, $rs + st + tr = 1$ y $rst = -6$.

**Paso 2.** Así que la suma es $\frac{1}{-6} = -\frac{1}{6}$.

**Respuesta: (B) $-\frac{1}{6}$**
