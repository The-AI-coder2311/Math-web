---
order: 12
difficulty: easy
lesson: 02-states-and-recursion
choices: ["$\\frac{1}{4}$","$\\frac{1}{3}$","$\\frac{1}{2}$","$\\frac{2}{3}$","$\\frac{3}{4}$"]
answer: B
mistakes:
  A: "Esa es la probabilidad de que Ben gane en su primer turno. También puede ganar después."
  C: "Empezar es una ventaja, así que Ben tiene menos de la mitad."
  D: "Esa es la probabilidad de Ana. La pregunta es sobre Ben."
  E: "Ben va segundo, así que su probabilidad es menor que la de Ana."
verify: "toFraction(sum(range(1, 200).map((k) => 0.5 ** (2 * k))))"
---

Ana y Ben se turnan para lanzar una moneda justa, empezando Ana. Gana quien saque cara primero. ¿Cuál es la probabilidad de que gane Ben?

## Hint

Sea $P$ la probabilidad de que gane quien está por lanzar. ¿Qué ecuación cumple $P$?

## Hint 2

$P = \frac{1}{2} + \frac{1}{4}P$, y la probabilidad de Ben es $1 - P$.

## Solution

**Paso 1.** Sea $P$ la probabilidad de que gane quien está por lanzar. Gana ahora con probabilidad $\frac{1}{2}$, o ambos fallan y regresa la misma posición: $P = \frac{1}{2} + \frac{1}{4}P$, así que $P = \frac{2}{3}$.

**Paso 2.** Esa es la probabilidad de Ana, así que la de Ben es $1 - \frac{2}{3} = \frac{1}{3}$.

**Respuesta: (B) $\frac{1}{3}$**

## Another way

Ben gana en su primer turno con probabilidad $\frac{1}{4}$, en el segundo con $\frac{1}{16}$, etcétera. La serie geométrica $\frac{1}{4} + \frac{1}{16} + \dots$ suma $\frac{1}{3}$.
