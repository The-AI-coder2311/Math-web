---
order: 4
difficulty: easy
lesson: 01-what-is-a-log
choices: ["1 y 2","2 y 3","3 y 4","4 y 5","5 y 6"]
answer: D
mistakes:
  A: "Las potencias de 3 crecen rápido, pero 3² es solo 9."
  B: "$3^3 = 27$, todavía muy por debajo de 200."
  C: "$3^4 = 81$, todavía por debajo de 200."
  E: "$3^5 = 243$, que ya pasa de 200."
verify: "(() => { const y = Math.floor(Math.log(200) / Math.log(3)); return y + \" y \" + (y + 1); })()"
---

¿Entre qué dos números enteros consecutivos está $\log_3 200$?

## Hint

Haz la lista de potencias de 3 hasta pasar de 200.

## Hint 2

3, 9, 27, 81, 243.

## Solution

**Paso 1.** $3^4 = 81$ y $3^5 = 243$.

**Paso 2.** Como $81 < 200 < 243$, el logaritmo está entre 4 y 5.

**Respuesta: (D) 4 y 5**
