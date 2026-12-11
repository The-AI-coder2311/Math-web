---
order: 20
difficulty: hard
from: polynomials/01-remainder-and-factor
choices: ["4","6","9","10","16"]
answer: D
mistakes:
  A: "Eso es 3 + 1. Suma la parte cúbica, 3 × 2 × 1 = 6."
  B: "Esa es solo la parte cúbica. Suma x + 1 = 4."
  C: "Revisa el producto en x = 3: 3 × 2 × 1 = 6, y luego suma 4."
  E: "Revisa la parte extra. Es x(x − 1)(x − 2), que vale 6 en x = 3."
verify: "(([b, c, d]) => 27 + 9 * b + 3 * c + d)(product(range(-20, 20), range(-20, 20), range(-20, 20)).find(([b, c, d]) => d === 1 && 1 + b + c + d === 2 && 8 + 4 * b + 2 * c + d === 3))"
---

$P(x)$ es un cúbico con coeficiente principal 1, y $P(0) = 1$, $P(1) = 2$ y $P(2) = 3$. ¿Cuánto es $P(3)$?

## Hint

Fíjate en $P(x) - (x + 1)$.

## Hint 2

$P(x) - (x + 1) = x(x - 1)(x - 2)$.

## Solution

$P(x) - (x + 1)$ es un cúbico mónico que vale 0 en 0, 1 y 2, así que es igual a $x(x - 1)(x - 2)$. Entonces $P(3) = 4 + 3 \times 2 \times 1 = 10$.

**Respuesta: (D) 10**
