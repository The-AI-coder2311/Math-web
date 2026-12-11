---
order: 17
difficulty: easy
lesson: 02-vieta-any-degree
choices: ["-9","-3","-2","2","3"]
answer: B
mistakes:
  A: "Divide entre el coeficiente principal, 3."
  C: "Esa es la suma de las raíces, −6 ÷ 3."
  D: "Ese es menos la suma de las raíces."
  E: "Revisa el signo. La suma por parejas es c ÷ a, sin signo menos."
verify: "Math.round(((z) => cprod([z[0], z[1]])[0] + cprod([z[1], z[2]])[0] + cprod([z[2], z[0]])[0])(roots([3, 6, -9, 1])))"
---

Sean $r$, $s$ y $t$ las raíces de $3x^3 + 6x^2 - 9x + 1$. ¿Cuánto es $rs + st + tr$?

## Hint

La suma por parejas es $\frac{c}{a}$, con signo más.

## Hint 2

Aquí $c = -9$ y $a = 3$.

## Solution

**Paso 1.** La suma por parejas es $\frac{c}{a} = \frac{-9}{3}$.

**Paso 2.** Eso es $-3$.

**Respuesta: (B) -3**
