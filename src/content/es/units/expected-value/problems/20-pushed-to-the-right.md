---
order: 20
difficulty: hard
lesson: 02-states-and-recursion
choices: ["$\\frac{1}{2}$","$\\frac{2}{3}$","$\\frac{3}{4}$","$\\frac{4}{5}$","$\\frac{8}{9}$"]
answer: D
mistakes:
  A: "Esa es la respuesta con una moneda justa. Aquí la ficha va a la derecha más seguido."
  B: "Esa es la probabilidad de un movimiento a la derecha, no de llegar a 4."
  C: "Revisa tus ecuaciones. La probabilidad de cada casilla es dos tercios la de su derecha más un tercio la de su izquierda."
  E: "Esa es la probabilidad de dos movimientos a la derecha seguidos. La ficha también puede ir a la izquierda y regresar."
verify: "toFraction(((p) => { for (let t = 0; t < 4000; t++) p = p.map((x, i) => (i === 0 ? 0 : i === 4 ? 1 : (2 * p[i + 1] + p[i - 1]) / 3)); return p[2]; })([0, 0, 0, 0, 1]))"
---

Una ficha está en la casilla 2 de un camino con casillas 0, 1, 2, 3, 4. En cada turno se mueve una casilla a la derecha con probabilidad $\frac{2}{3}$ o una a la izquierda con probabilidad $\frac{1}{3}$. Se detiene en 0 o en 4. ¿Cuál es la probabilidad de que llegue a 4?

## Hint

Escribe una ecuación para cada una de las casillas 1, 2 y 3.

## Hint 2

$p_1 = \frac{2}{3}p_2$, $p_2 = \frac{2}{3}p_3 + \frac{1}{3}p_1$, $p_3 = \frac{2}{3} + \frac{1}{3}p_2$.

## Solution

**Paso 1.** Usa la ecuación del centro. Con $p_1 = \frac{2}{3}p_2$ y $p_3 = \frac{2}{3} + \frac{1}{3}p_2$:

$$p_2 = \frac{2}{3}\left(\frac{2}{3} + \frac{1}{3}p_2\right) + \frac{1}{3} \times \frac{2}{3}p_2 = \frac{4}{9} + \frac{4}{9}p_2$$

**Paso 2.** Así que $\frac{5}{9}p_2 = \frac{4}{9}$ y $p_2 = \frac{4}{5}$.

**Respuesta: (D) $\frac{4}{5}$**

## Another way

Fórmula de la ruina del jugador: con $r = \frac{1/3}{2/3} = \frac{1}{2}$, la probabilidad es $\frac{1 - r^2}{1 - r^4} = \frac{3/4}{15/16} = \frac{4}{5}$.
