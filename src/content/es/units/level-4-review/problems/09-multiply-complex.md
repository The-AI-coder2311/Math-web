---
order: 9
difficulty: easy
from: complex-numbers/01-imaginary-unit
choices: ["$8 - i$","$4 - i$","$6 - 2i$","$8 + i$","$4 + 7i$"]
answer: A
mistakes:
  B: "Eso usa $-2i^2 = -2$. Como $i^2 = -1$, es $+2$."
  C: "Eso multiplica las partes reales y las imaginarias por separado. Desarrolla los cuatro productos."
  D: "Revisa los términos del medio: $-4i + 3i = -i$."
  E: "Revisa los signos de los términos del medio: 3i − 4i."
verify: "((z) => z[0] + (z[1] < 0 ? \" - \" : \" + \") + (Math.abs(z[1]) === 1 ? \"\" : Math.abs(z[1])) + \"i\")(cprod([[2, 1], [3, -2]]))"
---

¿Cuánto es $(2 + i)(3 - 2i)$?

## Hint

Desarrolla y luego cambia $i^2$ por $-1$.

## Hint 2

$6 - 4i + 3i - 2i^2$.

## Solution

$(2 + i)(3 - 2i) = 6 - 4i + 3i - 2i^2 = 6 - i + 2 = 8 - i$.

**Respuesta: (A) $8 - i$**
