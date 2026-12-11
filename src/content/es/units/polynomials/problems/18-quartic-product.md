---
order: 18
difficulty: medium
lesson: 02-vieta-any-degree
choices: ["-3","-2","2","3","5"]
answer: A
mistakes:
  B: "Ese es el segundo coeficiente, que va con la suma."
  C: "Ese es menos el segundo coeficiente, la suma de las raíces."
  D: "En un polinomio de grado 4, el producto lleva signo más: es igual al término constante tal cual."
  E: "Ese es el coeficiente de x², que va con los productos por parejas."
verify: "Math.round(cprod(roots([1, -2, 5, 4, -3]))[0])"
---

¿Cuál es el producto de las cuatro raíces de $x^4 - 2x^3 + 5x^2 + 4x - 3$?

## Hint

Los signos de Vieta se alternan menos, más, menos, más. El producto de cuatro raíces es el cuarto.

## Hint 2

En grado 4 con coeficiente principal 1, el producto de las raíces es igual al término constante.

## Solution

**Paso 1.** $(x - r_1)(x - r_2)(x - r_3)(x - r_4)$ tiene término constante $(-1)^4 r_1 r_2 r_3 r_4 = r_1 r_2 r_3 r_4$.

**Paso 2.** Así que el producto de las raíces es el término constante, $-3$.

**Respuesta: (A) -3**
