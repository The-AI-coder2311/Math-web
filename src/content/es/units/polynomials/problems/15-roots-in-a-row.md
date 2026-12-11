---
order: 15
difficulty: medium
lesson: 02-vieta-any-degree
choices: ["15","19","23","27","35"]
answer: C
mistakes:
  A: "Ese es el producto de las raíces. La respuesta es la suma por parejas."
  B: "Revisa las raíces. Son 1, 3 y 5."
  D: "Eso es 3 × 9. Usa las raíces para la suma por parejas: 3 + 15 + 5."
  E: "Revisa el producto de 3 y 5. La suma por parejas es 1 × 3 + 3 × 5 + 5 × 1."
verify: "range(-50, 50).find((k) => range(-20, 20).filter((x) => x ** 3 - 9 * x ** 2 + k * x - 15 === 0).length === 3)"
---

Las raíces de $x^3 - 9x^2 + kx - 15$ forman una sucesión aritmética. ¿Cuánto es $k$?

## Hint

Llama a las raíces $m - d$, $m$ y $m + d$. Su suma te dice $m$.

## Hint 2

La suma es $3m = 9$, así que $m = 3$. Luego usa el producto: $(3 - d) \times 3 \times (3 + d) = 15$.

## Solution

**Paso 1.** Las raíces suman 9, así que la raíz del medio es 3.

**Paso 2.** El producto da $3(9 - d^2) = 15$, así que $d^2 = 4$ y $d = 2$. Las raíces son 1, 3 y 5.

**Paso 3.** $k$ es la suma por parejas: $3 + 15 + 5 = 23$.

**Respuesta: (C) 23**
