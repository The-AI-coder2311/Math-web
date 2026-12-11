---
order: 16
difficulty: medium
lesson: 02-states-and-recursion
choices: ["$\\frac{1}{3}$","$\\frac{1}{2}$","$\\frac{5}{9}$","$\\frac{3}{5}$","$\\frac{2}{3}$"]
answer: D
mistakes:
  A: "Esa es la probabilidad de ganar en el primer lanzamiento. Las rondas siguientes suman más."
  B: "El primer jugador tiene ventaja, así que su probabilidad es mayor que un medio."
  C: "Esa es la probabilidad de que alguien gane en la primera ronda. Usa la ecuación de estados para el primer jugador."
  E: "Esa es la respuesta con una moneda. Aquí cada lanzamiento gana con probabilidad un tercio, no un medio."
verify: "toFraction(sum(range(0, 300).map((k) => (4 / 9) ** k / 3)))"
---

Dos jugadores se turnan para lanzar un dado justo. Gana el primero que saque 5 o 6. ¿Cuál es la probabilidad de que gane el jugador que lanza primero?

## Hint

Sea $P$ la probabilidad de que gane quien está por lanzar.

## Hint 2

$P = \frac{1}{3} + \frac{2}{3} \times \frac{2}{3} \times P$.

## Solution

**Paso 1.** El primer jugador gana ahora con probabilidad $\frac{1}{3}$. Si no, ambos fallan, con probabilidad $\frac{2}{3} \times \frac{2}{3} = \frac{4}{9}$, y el primer jugador vuelve a estar por lanzar:

$$P = \frac{1}{3} + \frac{4}{9}P$$

**Paso 2.** Así que $\frac{5}{9}P = \frac{1}{3}$ y $P = \frac{3}{5}$.

**Respuesta: (D) $\frac{3}{5}$**
