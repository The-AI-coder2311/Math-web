---
order: 9
difficulty: medium
lesson: 01-remainder-and-factor
choices: ["-3","$\\frac{5}{2}$","3","$\\frac{9}{2}$","5"]
answer: C
mistakes:
  A: "Revisa el signo: sustituir 2 da −2k, no +2k."
  B: "Tal vez olvidaste el término constante, 1."
  D: "Eso hace que el residuo sea 0. Se supone que es 3."
  E: "Eso sustituye x = −2. Dividir entre x − 2 significa sustituir 2."
verify: "range(-20, 20).find((k) => [1, 0, -k, 1].reduce((acc, c) => acc * 2 + c, 0) === 3)"
---

Al dividir $x^3 - kx + 1$ entre $x - 2$, el residuo es 3. ¿Cuánto es $k$?

## Hint

El residuo es $P(2)$.

## Hint 2

Iguala $8 - 2k + 1 = 3$.

## Solution

**Paso 1.** Por el Teorema del Residuo, $P(2) = 3$: $8 - 2k + 1 = 3$.

**Paso 2.** Así que $2k = 6$ y $k = 3$.

**Respuesta: (C) 3**
