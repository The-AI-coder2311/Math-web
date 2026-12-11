---
order: 1
difficulty: easy
from: expected-value/01-expected-value-tools
choices: ["5","$\\frac{11}{2}$","6","$\\frac{13}{2}$","10"]
answer: B
mistakes:
  A: "Esa es la mitad de la cara más grande. Promedia las diez caras."
  C: "Revisa la suma: 1 + 2 + ... + 10 = 55, y 55 ÷ 10 = 5.5."
  D: "Eso promedia del 3 al 10. Incluye el 1 y el 2."
  E: "Esa es la cara más grande, no el promedio."
verify: "fraction(sum(range(1, 10)), 10)"
---

Un dado justo de 10 caras tiene caras numeradas del 1 al 10. ¿Cuál es el valor esperado de un lanzamiento?

## Hint

Cada cara es igual de probable, así que el valor esperado es el promedio simple.

## Hint 2

$1 + 2 + \cdots + 10 = 55$.

## Solution

Las caras suman 55, así que el promedio es $\frac{55}{10} = \frac{11}{2}$.

**Respuesta: (B) $\frac{11}{2}$**
