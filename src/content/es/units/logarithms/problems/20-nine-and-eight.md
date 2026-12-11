---
order: 20
difficulty: medium
lesson: 02-log-rules
choices: ["1","6","9","17","72"]
answer: B
mistakes:
  A: "Las bases y los números no coinciden exactamente. Primero baja las potencias: 9 = 3² y 8 = 2³."
  C: "Eso es 3 × 3. Las potencias son 2 y 3."
  D: "Eso suma 9 y 8. Los logaritmos se multiplican y se cancelan."
  E: "Eso multiplica 9 y 8. Usa el cambio de base."
verify: "Math.round(Math.log2(9) * Math.log(8) / Math.log(3))"
---

¿Cuánto es $\log_2 9 \times \log_3 8$?

## Hint

Saca las potencias: $9 = 3^2$ y $8 = 2^3$.

## Hint 2

$\log_2 9 = 2\log_2 3$ y $\log_3 8 = 3\log_3 2$.

## Solution

**Paso 1.** $\log_2 9 \times \log_3 8 = 2\log_2 3 \times 3\log_3 2$.

**Paso 2.** $\log_2 3 \times \log_3 2 = 1$, así que la respuesta es $2 \times 3 = 6$.

**Respuesta: (B) 6**
