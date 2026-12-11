---
order: 19
difficulty: medium
lesson: 02-states-and-recursion
choices: ["$\\frac{1}{9}$","$\\frac{1}{8}$","$\\frac{1}{7}$","$\\frac{1}{6}$","$\\frac{1}{3}$"]
answer: C
mistakes:
  A: "Revisa la probabilidad de que una ronda completa pase sin caras. Es un octavo, no un noveno."
  B: "Esa es la probabilidad de que el tercero gane en la primera ronda. Las siguientes rondas suman más."
  D: "Revisa la probabilidad de una ronda sin caras: (1/2) × (1/2) × (1/2)."
  E: "Los tres no tienen la misma probabilidad. Ir al último es una desventaja."
verify: "toFraction(sum(range(0, 300).map((k) => 0.5 ** (3 * k + 3))))"
---

Tres amigos se turnan para lanzar una moneda justa siempre en el mismo orden: primero, segundo, tercero, primero, etcétera. Gana quien saque cara primero. ¿Cuál es la probabilidad de que gane el tercero?

## Hint

El tercero gana en una ronda cuando los dos primeros sacan cruz y él saca cara.

## Hint 2

Eso tiene probabilidad $\frac{1}{8}$ en cada ronda. Una ronda sin ninguna cara también tiene probabilidad $\frac{1}{8}$, y entonces todo vuelve a empezar.

## Solution

**Paso 1.** Sea $P$ la probabilidad del tercero. En la primera ronda gana con probabilidad $\frac{1}{8}$. Con probabilidad $\frac{1}{8}$ nadie gana y el juego vuelve a empezar:

$$P = \frac{1}{8} + \frac{1}{8}P$$

**Paso 2.** Así que $\frac{7}{8}P = \frac{1}{8}$ y $P = \frac{1}{7}$.

Las tres probabilidades son $\frac{4}{7}$, $\frac{2}{7}$ y $\frac{1}{7}$, que suman 1.

**Respuesta: (C) $\frac{1}{7}$**
