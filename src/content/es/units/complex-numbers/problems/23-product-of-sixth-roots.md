---
order: 23
difficulty: medium
lesson: 03-roots-of-unity
choices: ["-6","-1","0","1","6"]
answer: B
mistakes:
  A: "Todas las raíces tienen longitud 1, así que su producto también tiene longitud 1."
  C: "0 no es raíz, así que el producto no puede ser 0."
  D: "Revisa las raíces reales: 1 y −1 multiplican −1, y las otras parejas multiplican 1."
  E: "Eso cuenta las raíces. Multiplícalas."
verify: "Math.round(cprod(roots([1, 0, 0, 0, 0, 0, -1]))[0])"
---

¿Cuál es el producto de las 6 soluciones de $z^6 = 1$?

## Hint

Usa Vieta en $z^6 - 1$.

## Hint 2

En grado par, el producto de las raíces es igual al término constante.

## Solution

**Paso 1.** En $z^6 - 1$, el producto de las raíces es $(-1)^6 \times (-1) = -1$.

**Comprueba:** las raíces son $1$, $-1$ y dos parejas conjugadas. Cada pareja multiplica 1, y $1 \times (-1) = -1$.

**Respuesta: (B) -1**
