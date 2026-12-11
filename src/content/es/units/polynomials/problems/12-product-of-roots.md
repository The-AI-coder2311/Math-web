---
order: 12
difficulty: easy
lesson: 02-vieta-any-degree
choices: ["-12","-5","2","5","12"]
answer: E
mistakes:
  A: "En un cúbico, el producto de las raíces es menos el término constante."
  B: "Ese es el segundo coeficiente, que va con la suma de las raíces."
  C: "Ese es menos el coeficiente de x. Usa el término constante."
  D: "Ese es el segundo coeficiente. El producto sale del término constante."
verify: "Math.round(cprod(roots([1, 5, -2, -12]))[0])"
---

¿Cuál es el producto de las raíces de $x^3 + 5x^2 - 2x - 12$?

## Hint

En un cúbico con coeficiente principal 1, los signos de Vieta van menos, más, menos.

## Hint 2

El producto de las raíces es $-d$, donde $d$ es el término constante.

## Solution

**Paso 1.** En $x^3 + bx^2 + cx + d$, el producto de las raíces es $-d$.

**Paso 2.** Aquí $d = -12$, así que el producto es 12.

**Respuesta: (E) 12**
