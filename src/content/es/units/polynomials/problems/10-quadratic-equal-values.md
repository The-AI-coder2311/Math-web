---
order: 10
difficulty: hard
lesson: 01-remainder-and-factor
choices: ["-5","7","12","19","31"]
answer: D
mistakes:
  A: "Revisa los signos: (1 − 2)(1 − 5) = (−1)(−4) = +4."
  B: "Ese es el valor en x = 2 y en x = 5. En x = 1 hay una parte extra."
  C: "Tal vez olvidaste el coeficiente principal, 3."
  E: "Revisa la parte extra: 3 × (−1) × (−4) = 12, así que P(1) = 7 + 12."
verify: "(([b, c]) => 3 + b + c)(product(range(-50, 50), range(-50, 50)).find(([b, c]) => 12 + 2 * b + c === 7 && 75 + 5 * b + c === 7))"
---

$P(x)$ es un cuadrático con coeficiente principal 3, y $P(2) = P(5) = 7$. ¿Cuánto es $P(1)$?

## Hint

Fíjate en $P(x) - 7$. ¿Dónde vale cero?

## Hint 2

$P(x) - 7 = 3(x - 2)(x - 5)$.

## Solution

**Paso 1.** $P(x) - 7$ tiene raíces 2 y 5 y coeficiente principal 3, así que $P(x) = 7 + 3(x - 2)(x - 5)$.

**Paso 2.** $P(1) = 7 + 3 \times (-1) \times (-4) = 7 + 12 = 19$.

**Respuesta: (D) 19**
