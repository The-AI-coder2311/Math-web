---
order: 34
difficulty: hard
from: trigonometry/02-identities
choices: ["1","2","4","8","16"]
answer: C
mistakes:
  A: "Cada factor es mayor que 1, así que el producto es mayor que 1."
  B: "Esa es una pareja. Hay dos parejas que suman $45^\\circ$: 5 con 40, y 10 con 35."
  D: "Eso es $2^3$. Hay 4 factores, pero solo forman 2 parejas."
  E: "Eso es $2^4$, como si cada factor fuera 2. Cada pareja de factores multiplica 2."
verify: "Math.round([5, 10, 35, 40].reduce((p, d) => p * (1 + Math.tan((d * Math.PI) / 180)), 1))"
---

¿Cuánto es $(1 + \tan 5^\circ)(1 + \tan 10^\circ)(1 + \tan 35^\circ)(1 + \tan 40^\circ)$?

## Hint

Junta los ángulos que suman $45^\circ$. Usa la fórmula de la tangente de una suma en cada pareja.

## Hint 2

Si $A + B = 45^\circ$, entonces $\frac{\tan A + \tan B}{1 - \tan A \tan B} = 1$. Acomoda eso y desarrolla $(1 + \tan A)(1 + \tan B)$.

## Solution

**Paso 1.** Si $A + B = 45^\circ$, entonces $\tan(A + B) = 1$, así que $\tan A + \tan B = 1 - \tan A \tan B$.

**Paso 2.** Entonces $(1 + \tan A)(1 + \tan B) = 1 + (\tan A + \tan B) + \tan A \tan B = 1 + 1 = 2$.

**Paso 3.** Junta $5^\circ$ con $40^\circ$ y $10^\circ$ con $35^\circ$. Cada pareja da 2, así que el producto es $2 \times 2 = 4$.

**Respuesta: (C) 4**
