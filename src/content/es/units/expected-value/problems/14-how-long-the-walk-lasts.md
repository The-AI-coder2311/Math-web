---
order: 14
difficulty: easy
lesson: 02-states-and-recursion
choices: ["8","10","12","16","36"]
answer: A
mistakes:
  B: "Usa $k(n - k)$ con $k = 2$ y $n = 6$."
  C: "Tal vez multiplicaste 2 por 6. El segundo número es la distancia al extremo lejano, 4."
  D: "Eso es 4 al cuadrado. Multiplica las dos distancias a los extremos."
  E: "Esa es la longitud del camino al cuadrado."
verify: "Math.round(((e) => { for (let t = 0; t < 20000; t++) e = e.map((x, i) => (i === 0 || i === 6 ? 0 : 1 + (e[i - 1] + e[i + 1]) / 2)); return e[2]; })(Array(7).fill(0)))"
---

Una ficha está en la casilla 2 de un camino con casillas del 0 al 6. En cada turno, una moneda justa la mueve una casilla a la izquierda o a la derecha. Se detiene en 0 o en 6. ¿Cuál es el número esperado de movimientos?

## Hint

Usa el atajo de la caminata justa entre dos paredes.

## Hint 2

Desde la casilla $k$ de un camino de 0 a $n$, la caminata dura $k(n - k)$ movimientos en promedio.

## Solution

**Paso 1.** Aquí $k = 2$ y $n - k = 4$.

**Paso 2.** El número esperado de movimientos es $2 \times 4 = 8$.

**Respuesta: (A) 8**

## Another way

Sea $e_i$ el número esperado de movimientos desde la casilla $i$, con $e_0 = e_6 = 0$ y $e_i = 1 + \frac{e_{i-1} + e_{i+1}}{2}$. Resolviendo: $e_1 = 5$, $e_2 = 8$, $e_3 = 9$.
