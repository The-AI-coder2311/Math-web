---
order: 2
difficulty: easy
lesson: 01-remainder-and-factor
choices: ["-31","-7","1","9","17"]
answer: C
mistakes:
  A: "Revisa el signo del término del medio. $4 \\times (-2)^2$ es 16 positivo."
  B: "Ese es el término constante. Sustituye x = −2."
  D: "Tal vez olvidaste el término cúbico. $(-2)^3 = -8$ también cuenta."
  E: "Eso es P(2). Dividir entre x + 2 significa sustituir −2."
verify: "[1, 4, 0, -7].reduce((acc, c) => acc * -2 + c, 0)"
---

¿Cuál es el residuo al dividir $x^3 + 4x^2 - 7$ entre $x + 2$?

## Hint

Escribe $x + 2$ como $x - (-2)$.

## Hint 2

El residuo es $P(-2)$.

## Solution

**Paso 1.** Dividir entre $x + 2 = x - (-2)$ deja residuo $P(-2)$.

**Paso 2.** $P(-2) = -8 + 16 - 7 = 1$.

**Respuesta: (C) 1**
