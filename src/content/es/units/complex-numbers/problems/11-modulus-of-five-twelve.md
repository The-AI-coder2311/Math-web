---
order: 11
difficulty: easy
lesson: 02-complex-plane
choices: ["7","$\\sqrt{119}$","13","17","169"]
answer: C
mistakes:
  A: "Eso es 12 − 5. El módulo usa el Teorema de Pitágoras."
  B: "Eso resta los cuadrados. Súmalos: 25 + 144."
  D: "Eso es 5 + 12. Usa el Teorema de Pitágoras."
  E: "Ese es el módulo al cuadrado. Saca la raíz cuadrada."
verify: "Math.hypot(5, -12)"
---

¿Cuánto es $|5 - 12i|$?

## Hint

$|a + bi| = \sqrt{a^2 + b^2}$.

## Hint 2

$\sqrt{25 + 144}$.

## Solution

**Paso 1.** $|5 - 12i| = \sqrt{25 + 144} = \sqrt{169}$.

**Paso 2.** Eso es 13.

**Respuesta: (C) 13**
