---
order: 8
difficulty: hard
lesson: 01-remainder-and-factor
choices: ["10","24","30","34","40"]
answer: D
mistakes:
  A: "Eso es 2 × 5. También necesitas la parte cúbica, (x − 1)(x − 2)(x − 3), en x = 5."
  B: "Esa es solo la parte cúbica en x = 5. Suma 2x = 10."
  C: "Revisa el producto: 4 × 3 × 2 = 24, y luego suma 10."
  E: "Revisa la parte extra en x = 5: (5 − 1)(5 − 2)(5 − 3) = 24, no 30."
verify: "(([b, c, d]) => 125 + 25 * b + 5 * c + d)(product(range(-20, 20), range(-20, 20), range(-20, 20)).find(([b, c, d]) => 1 + b + c + d === 2 && 8 + 4 * b + 2 * c + d === 4 && 27 + 9 * b + 3 * c + d === 6))"
---

$P(x)$ es un polinomio cúbico con coeficiente principal 1. Si $P(1) = 2$, $P(2) = 4$ y $P(3) = 6$, ¿cuánto es $P(5)$?

## Hint

Fíjate en $P(x) - 2x$. ¿Dónde vale cero?

## Hint 2

$P(x) - 2x$ es un cúbico con coeficiente principal 1 y raíces 1, 2 y 3.

## Solution

**Paso 1.** $P(x) - 2x$ vale 0 en $x = 1, 2, 3$, y tiene coeficiente principal 1. Por el Teorema del Factor,

$$P(x) - 2x = (x - 1)(x - 2)(x - 3)$$

**Paso 2.** Así que $P(5) = 10 + 4 \times 3 \times 2 = 34$.

**Respuesta: (D) 34**
