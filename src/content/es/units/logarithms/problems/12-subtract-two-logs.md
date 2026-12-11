---
order: 12
difficulty: easy
lesson: 02-log-rules
choices: ["3","4","5","32","93"]
answer: C
mistakes:
  A: "Revisa el cociente: 96 ÷ 3 = 32."
  B: "$2^4 = 16$, no 32."
  D: "Eso es 96 ÷ 3. Saca su logaritmo."
  E: "Eso le resta 3 a 96. La regla del cociente divide."
verify: "Math.round(Math.log2(96) - Math.log2(3))"
---

¿Cuánto es $\log_2 96 - \log_2 3$?

## Hint

Usa la regla del cociente.

## Hint 2

$\log_2 96 - \log_2 3 = \log_2 \frac{96}{3}$.

## Solution

**Paso 1.** $\log_2 \frac{96}{3} = \log_2 32$.

**Paso 2.** $2^5 = 32$, así que la respuesta es 5.

**Respuesta: (C) 5**
