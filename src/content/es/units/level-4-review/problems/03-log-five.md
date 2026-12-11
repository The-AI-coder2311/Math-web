---
order: 3
difficulty: easy
from: logarithms/01-what-is-a-log
choices: ["-3","$\\frac{1}{3}$","3","25"]
answer: C
mistakes:
  A: "El número 125 es mayor que 1, así que su logaritmo es positivo."
  B: "Eso es $\\log_{125} 5$. Aquí la base es 5."
  D: "Eso es 125 ÷ 5. Un logaritmo pide una potencia."
verify: "Math.round(Math.log(125) / Math.log(5))"
---

¿Cuánto es $\log_5 125$?

## Hint

Pregúntate: ¿5 a qué potencia da 125?

## Hint 2

$5^2 = 25$ y $5^3 = ?$

## Solution

Como $5^3 = 125$, $\log_5 125 = 3$.

**Respuesta: (C) 3**
