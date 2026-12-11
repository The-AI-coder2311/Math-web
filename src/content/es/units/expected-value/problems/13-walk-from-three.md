---
order: 13
difficulty: easy
lesson: 02-states-and-recursion
choices: ["$\\frac{2}{5}$","$\\frac{1}{2}$","$\\frac{3}{5}$","$\\frac{2}{3}$","$\\frac{3}{4}$"]
answer: C
mistakes:
  A: "Esa es la probabilidad de llegar a 0. La pregunta es sobre 5."
  B: "La ficha empieza más cerca de 5 que de 0, así que su probabilidad es mayor que un medio."
  D: "Usa la regla de la caminata justa: inicio ÷ longitud."
  E: "Revisa la longitud del camino. Va de 0 a 5."
verify: "toFraction(((p) => { for (let t = 0; t < 4000; t++) p = p.map((x, i) => (i === 0 ? 0 : i === 5 ? 1 : (p[i - 1] + p[i + 1]) / 2)); return p[3]; })([0, 0, 0, 0, 0, 1]))"
---

Una ficha está en la casilla 3 de un camino con casillas 0, 1, 2, 3, 4, 5. En cada turno, una moneda justa la mueve una casilla a la izquierda o a la derecha. Se detiene al llegar a 0 o a 5. ¿Cuál es la probabilidad de que llegue a 5?

## Hint

En una caminata justa, la probabilidad de llegar al extremo lejano crece de manera pareja de 0 a 1.

## Hint 2

Desde la casilla $k$ de un camino de 0 a $n$, la probabilidad de llegar a $n$ es $\frac{k}{n}$.

## Solution

**Paso 1.** Las probabilidades $p_0, p_1, \dots, p_5$ van de 0 a 1 de manera pareja, porque cada una es el promedio de sus vecinas.

**Paso 2.** Así que $p_3 = \frac{3}{5}$.

**Respuesta: (C) $\frac{3}{5}$**
