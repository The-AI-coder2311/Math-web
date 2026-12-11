---
order: 8
difficulty: medium
lesson: 01-what-is-a-log
choices: ["$11^{10}$","$7^{20}$","$2^{60}$","$3^{40}$","$5^{30}$"]
answer: E
mistakes:
  A: "Escribe cada uno como algo a la décima: esta es la base más pequeña, 11."
  B: "$7^{20} = 49^{10}$, que es pequeño comparado con los otros."
  C: "$2^{60} = 64^{10}$. Compara su base con las demás."
  D: "$3^{40} = 81^{10}$, pero otra opción tiene una base mayor."
verify: "[\"11^{10}\", \"7^{20}\", \"2^{60}\", \"3^{40}\", \"5^{30}\"][[10 * Math.log(11), 20 * Math.log(7), 60 * Math.log(2), 40 * Math.log(3), 30 * Math.log(5)].reduce((best, x, i, all) => (x > all[best] ? i : best), 0)]"
---

¿Cuál de estos números es el mayor?

## Hint

Todos los exponentes son múltiplos de 10. Escribe cada número como algo a la décima potencia.

## Hint 2

Por ejemplo, $2^{60} = (2^6)^{10} = 64^{10}$.

## Solution

**Paso 1.** Reescribe con exponente 10: $11^{10}$, $7^{20} = 49^{10}$, $2^{60} = 64^{10}$, $3^{40} = 81^{10}$ y $5^{30} = 125^{10}$.

**Paso 2.** La base más grande es 125, así que $5^{30}$ es el mayor.

**Respuesta: (E) $5^{30}$**
