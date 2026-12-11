---
order: 13
difficulty: easy
lesson: 02-log-rules
choices: ["2","4","6","8","16"]
answer: D
mistakes:
  A: "Eso es $\\log_3 9$. La cuarta potencia lo multiplica por 4."
  B: "Ese es solo el exponente. Multiplícalo por log₃ 9."
  C: "Eso suma 2 y 4. La regla de la potencia multiplica."
  E: "Eso es 4 × 4. El logaritmo de 9 en base 3 es 2."
verify: "Math.round(Math.log(9 ** 4) / Math.log(3))"
---

¿Cuánto es $\log_3 \left(9^4\right)$?

## Hint

Baja el exponente con la regla de la potencia.

## Hint 2

$\log_3 (9^4) = 4 \log_3 9$.

## Solution

**Paso 1.** $\log_3 (9^4) = 4 \log_3 9 = 4 \times 2$.

**Paso 2.** Eso es 8. Comprueba: $9^4 = 3^8$.

**Respuesta: (D) 8**
