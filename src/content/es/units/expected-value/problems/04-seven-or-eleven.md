---
order: 4
difficulty: medium
lesson: 01-expected-value-tools
choices: ["4","$\\frac{9}{2}$","6","9","18"]
answer: B
mistakes:
  A: "Cuenta otra vez los resultados ganadores. Son 8, no 9."
  C: "Esa es la espera de un 7 solo. Un 11 también gana."
  D: "Un 7 se puede formar de 6 maneras, no 2. Cuenta de nuevo."
  E: "Esa es la espera de un 11 solo, que tiene 2 resultados ganadores de 36."
verify: "toFraction(36 / product(range(1, 6), range(1, 6)).filter(([a, b]) => a + b === 7 || a + b === 11).length)"
---

Lanzas dos dados justos una y otra vez hasta que su suma es 7 u 11. ¿Cuál es el número esperado de lanzamientos?

## Hint

Cuenta las maneras en que dos dados suman 7 y suman 11.

## Hint 2

Hay 6 maneras de sumar 7 y 2 de sumar 11, de 36.

## Solution

**Paso 1.** La probabilidad de éxito en un lanzamiento es $\frac{6 + 2}{36} = \frac{8}{36} = \frac{2}{9}$.

**Paso 2.** La regla del tiempo de espera da $\frac{1}{p} = \frac{9}{2}$ lanzamientos.

**Respuesta: (B) $\frac{9}{2}$**
