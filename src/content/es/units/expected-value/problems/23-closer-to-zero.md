---
order: 23
difficulty: easy
lesson: 03-geometric-probability
choices: ["$\\frac{1}{4}$","$\\frac{3}{8}$","$\\frac{1}{2}$","$\\frac{5}{8}$","$\\frac{3}{4}$"]
answer: B
mistakes:
  A: "El corte está a la mitad entre 0 y 9, en 4.5, no en 3."
  C: "Los puntos después de 9 también están más cerca de 9, así que sirven menos de la mitad."
  D: "Esa es la probabilidad de estar más cerca de 9."
  E: "Eso es 9 de 12. Busca el punto medio entre 0 y 9."
verify: "toFraction(range(0, 11999).filter((i) => { const x = (i + 0.5) / 1000; return x < Math.abs(x - 9); }).length / 12000)"
---

Se elige un punto al azar en la recta numérica entre 0 y 12. ¿Cuál es la probabilidad de que esté más cerca de 0 que de 9?

## Hint

¿Dónde está el punto que está a la misma distancia de 0 y de 9?

## Hint 2

Los puntos más cerca de 0 que de 9 están a la izquierda de 4.5.

## Solution

**Paso 1.** El punto medio entre 0 y 9 es 4.5. Los puntos de 0 a 4.5 están más cerca de 0.

**Paso 2.** Es una longitud de 4.5 de 12, así que la probabilidad es $\frac{4.5}{12} = \frac{3}{8}$.

**Respuesta: (B) $\frac{3}{8}$**
