---
order: 28
difficulty: hard
lesson: 03-geometric-probability
choices: ["$\\frac{1}{3}$","$\\frac{1}{2}$","$\\frac{2}{3}$","$\\frac{7}{10}$","$\\frac{3}{4}$"]
answer: E
mistakes:
  A: "Eso es más o menos donde queda en promedio el menor de dos números."
  B: "Ese es el promedio de un número. El mayor de tres tiende a ser más alto."
  C: "Ese es el promedio del mayor de dos números. Con tres, el mayor es todavía más alto."
  D: "Usa los pedazos: tres puntos cortan el segmento en cuatro pedazos de igual longitud promedio."
verify: "toFraction(Math.round(sum(range(0, 99999).map((i) => 1 - ((i + 0.5) / 100000) ** 3)) / 100000 * 1e8) / 1e8)"
---

Se eligen tres números al azar entre 0 y 1. ¿Cuál es el valor esperado del mayor de los tres?

## Hint

Tres puntos al azar cortan el segmento de 0 a 1 en cuatro pedazos.

## Hint 2

Por simetría, cada uno de los cuatro pedazos mide en promedio $\frac{1}{4}$.

## Solution

**Paso 1.** Tres puntos al azar cortan el segmento en cuatro pedazos. Ninguno es favorecido, así que cada uno mide en promedio $\frac{1}{4}$.

**Paso 2.** El punto mayor está después de tres pedazos, así que su posición promedio es $3 \times \frac{1}{4} = \frac{3}{4}$.

**Respuesta: (E) $\frac{3}{4}$**
