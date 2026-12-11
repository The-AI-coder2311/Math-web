---
order: 11
difficulty: easy
lesson: 02-log-rules
choices: ["2","3","4","10","65"]
answer: B
mistakes:
  A: "Revisa el producto: 25 × 40 = 1000, no 100."
  C: "$\\log 1000 = 3$, porque $10^3 = 1000$."
  D: "Esa es la base. Junta los logaritmos y luego evalúa."
  E: "Eso suma 25 y 40. La regla del producto los multiplica."
verify: "Math.round(Math.log10(25) + Math.log10(40))"
---

¿Cuánto es $\log 25 + \log 40$? (La base es 10.)

## Hint

Usa la regla del producto para juntar los logaritmos.

## Hint 2

$\log 25 + \log 40 = \log(25 \times 40)$.

## Solution

**Paso 1.** $\log 25 + \log 40 = \log 1000$.

**Paso 2.** $10^3 = 1000$, así que la respuesta es 3.

**Respuesta: (B) 3**
