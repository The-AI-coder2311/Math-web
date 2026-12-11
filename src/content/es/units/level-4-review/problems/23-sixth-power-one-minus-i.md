---
order: 23
difficulty: medium
from: complex-numbers/02-complex-plane
choices: ["$-8$","$8$","$-8i$","$8i$","$64i$"]
answer: D
mistakes:
  A: "Revisa el ángulo: 6 × (−45°) = −270°, que apunta hacia arriba."
  B: "Revisa otra vez el ángulo. El resultado apunta sobre el eje imaginario."
  C: "Revisa el signo: −270° apunta igual que +90°."
  E: "Revisa la longitud: (√2)⁶ = 8, no 64."
verify: "((z) => (Math.round(z[0]) === 0 && Math.round(z[1]) === 8 ? \"8i\" : \"?\"))(cprod(Array(6).fill([1, -1])))"
---

¿Cuánto es $(1 - i)^6$?

## Hint

$(1 - i)^2 = -2i$.

## Hint 2

Así que $(1 - i)^6 = (-2i)^3$.

## Solution

$(1 - i)^2 = 1 - 2i + i^2 = -2i$. Entonces $(1 - i)^6 = (-2i)^3 = -8i^3 = 8i$.

**Respuesta: (D) $8i$**
