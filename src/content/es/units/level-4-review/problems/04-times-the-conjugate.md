---
order: 4
difficulty: easy
from: complex-numbers/01-imaginary-unit
choices: ["5","6","9","13","25"]
answer: D
mistakes:
  A: "Eso trata $(2i)(-2i)$ como $-4$. Es $-4i^2$, e $i^2 = -1$, así que se suma 4."
  B: "Eso suma los dos 3. Multiplica los dos números término por término."
  C: "Eso deja solo $3 \\times 3$. El término $(2i)(-2i)$ también cuenta."
  E: "Eso es $(3 + 2)^2$. Multiplica $(3 + 2i)(3 - 2i)$ término por término."
verify: "cprod([[3, 2], [3, -2]])[0]"
---

¿Cuánto es $(3 + 2i)(3 - 2i)$?

## Hint

Es una diferencia de cuadrados: $(a + b)(a - b) = a^2 - b^2$.

## Hint 2

Aquí $b = 2i$, así que $b^2 = 4i^2$. ¿Cuánto es $i^2$?

## Solution

$(3 + 2i)(3 - 2i) = 9 - (2i)^2 = 9 - 4i^2$. Como $i^2 = -1$, esto es $9 + 4 = 13$.

Un número por su conjugado siempre da un número real: $(a + bi)(a - bi) = a^2 + b^2$.

**Respuesta: (D) 13**
