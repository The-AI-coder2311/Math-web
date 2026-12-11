---
order: 19
difficulty: easy
lesson: 02-complex-plane
choices: ["3","4","5","7","25"]
answer: C
mistakes:
  A: "Esa es solo la distancia vertical."
  B: "Esa es solo la distancia horizontal."
  D: "Eso suma las distancias horizontal y vertical. Usa el Teorema de Pitágoras."
  E: "Esa es la distancia al cuadrado."
verify: "Math.hypot(3 - -1, 2 - -1)"
---

En el plano complejo, ¿qué tan lejos están los puntos $3 + 2i$ y $-1 - i$?

## Hint

La distancia es el módulo de la diferencia.

## Hint 2

$(3 + 2i) - (-1 - i) = 4 + 3i$.

## Solution

**Paso 1.** La diferencia es $4 + 3i$.

**Paso 2.** Su módulo es $\sqrt{16 + 9} = 5$.

**Respuesta: (C) 5**
