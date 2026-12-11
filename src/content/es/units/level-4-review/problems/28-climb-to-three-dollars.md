---
order: 28
difficulty: hard
from: expected-value/02-states-and-recursion
choices: ["$\\frac{1}{3}$","$\\frac{4}{9}$","$\\frac{4}{7}$","$\\frac{2}{3}$","$\\frac{8}{9}$"]
answer: C
mistakes:
  A: "Esa es la respuesta para un juego justo. Aquí gana cada ronda con probabilidad $\\frac{2}{3}$."
  B: "Esa es la probabilidad de que gane las dos primeras rondas. También puede perder una ronda desde 2 dólares y volver a subir."
  D: "Esa es la probabilidad de ganar una ronda. Necesita dos victorias más que derrotas antes de quedarse sin dinero."
  E: "Eso es $1 - \\frac{1}{9}$, como si se quedara sin dinero solo tras dos derrotas seguidas. Desde 1 dólar, una sola derrota termina el juego."
verify: "(() => { let p1 = 0, p2 = 0; for (let i = 0; i < 500; i++) { p1 = (2 / 3) * p2; p2 = 2 / 3 + p1 / 3; } return toFraction(p1); })()"
---

Mía tiene \$1. Juega rondas de un juego. En cada ronda gana \$1 con probabilidad $\frac{2}{3}$ o pierde \$1 con probabilidad $\frac{1}{3}$. Se detiene cuando tiene \$0 o \$3. ¿Cuál es la probabilidad de que termine con \$3?

## Hint

Sean $p_1$ y $p_2$ sus probabilidades de llegar a \$3 empezando con \$1 y con \$2.

## Hint 2

Desde \$1, una ronda la lleva a \$2 o a \$0. Desde \$2, una ronda la lleva a \$3 o de regreso a \$1.

## Solution

**Paso 1.** Desde \$1: $p_1 = \frac{2}{3}p_2 + \frac{1}{3} \cdot 0 = \frac{2}{3}p_2$.

**Paso 2.** Desde \$2: $p_2 = \frac{2}{3} \cdot 1 + \frac{1}{3}p_1$.

**Paso 3.** Sustituye la primera ecuación en la segunda: $p_2 = \frac{2}{3} + \frac{2}{9}p_2$, así que $\frac{7}{9}p_2 = \frac{2}{3}$ y $p_2 = \frac{6}{7}$.

**Paso 4.** Entonces $p_1 = \frac{2}{3} \cdot \frac{6}{7} = \frac{4}{7}$.

**Respuesta: (C) $\frac{4}{7}$**
