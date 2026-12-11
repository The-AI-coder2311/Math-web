---
order: 4
difficulty: easy
lesson: 01-remainder-and-factor
choices: ["1","16","81","256","625"]
answer: B
mistakes:
  A: "Esa sería la respuesta para (2x − 1)^4. Aquí sustituir 1 da 3 − 1 = 2."
  C: "Ese es el coeficiente principal, 3 a la cuarta. Suma todos los coeficientes."
  D: "Eso es (3 + 1)^4. El término constante es −1, no +1."
  E: "Sustituye x = 1, lo que da 2 a la cuarta."
verify: "sum(Array(4).fill([-1, 3]).reduce((p, q) => Array.from({ length: p.length + q.length - 1 }, (_, i) => sum(q.map((c, j) => c * (p[i - j] ?? 0)))), [1]))"
---

Al desarrollar $(3x - 1)^4$, ¿cuánto suman sus coeficientes?

## Hint

Sustituir $x = 1$ suma todos los coeficientes.

## Hint 2

$(3 \times 1 - 1)^4 = 2^4$.

## Solution

**Paso 1.** La suma de los coeficientes es $P(1)$.

**Paso 2.** $P(1) = (3 - 1)^4 = 2^4 = 16$.

**Respuesta: (B) 16**
