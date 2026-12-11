---
order: 1
difficulty: easy
lesson: 01-remainder-and-factor
choices: ["5","32","59","86","140"]
answer: B
mistakes:
  A: "Ese es el término constante. Sustituye x = 3 para obtener el residuo."
  C: "Revisa el término del medio: $2 \\times 3^3 = 54$, no 27."
  D: "Tal vez olvidaste el término cúbico. Todos los términos cuentan al sustituir 3."
  E: "Eso es P(−3). Dividir entre x − 3 significa sustituir 3 positivo."
verify: "[1, -2, 0, 0, 5].reduce((acc, c) => acc * 3 + c, 0)"
---

¿Cuál es el residuo al dividir $x^4 - 2x^3 + 5$ entre $x - 3$?

## Hint

Usa el Teorema del Residuo: el residuo al dividir entre $x - a$ es $P(a)$.

## Hint 2

Sustituye $x = 3$.

## Solution

**Paso 1.** Por el Teorema del Residuo, el residuo es $P(3)$.

**Paso 2.** $P(3) = 81 - 54 + 5 = 32$.

**Respuesta: (B) 32**
