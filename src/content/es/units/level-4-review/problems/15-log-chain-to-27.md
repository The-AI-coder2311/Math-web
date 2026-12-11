---
order: 15
difficulty: medium
from: logarithms/02-log-rules
choices: ["-3","1","2","3"]
answer: D
mistakes:
  A: "27 es mayor que 3, así que el logaritmo es positivo."
  B: "La cadena no se cancela a 1. Colapsa a la primera base y el último número."
  C: "$3^2 = 9$, no 27."
verify: "Math.round(Math.log(5) / Math.log(3) * Math.log(7) / Math.log(5) * Math.log(27) / Math.log(7))"
---

¿Cuánto es $\log_3 5 \cdot \log_5 7 \cdot \log_7 27$?

## Hint

Escribe cada logaritmo como fracción de logaritmos base 10.

## Hint 2

Todo se cancela excepto $\frac{\log 27}{\log 3}$.

## Solution

El producto colapsa a $\log_3 27 = 3$.

**Respuesta: (D) 3**
