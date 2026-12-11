---
order: 1
difficulty: easy
lesson: 01-what-is-a-log
choices: ["2","3","4","16","60"]
answer: B
mistakes:
  A: "$4^2 = 16$, no 64."
  C: "Esa es la base. El logaritmo es la potencia."
  D: "Eso es 64 ÷ 4. Un logaritmo pide una potencia, no un cociente."
  E: "Eso es 64 − 4. Pregúntate: ¿4 a qué potencia da 64?"
verify: "range(0, 10).find((y) => 4 ** y === 64)"
---

¿Cuánto es $\log_4 64$?

## Hint

Pregúntate: ¿4 a qué potencia da 64?

## Hint 2

$4^2 = 16$ y $4^3 = ?$

## Solution

**Paso 1.** $\log_4 64$ es la potencia de 4 que da 64.

**Paso 2.** $4^3 = 64$, así que la respuesta es 3.

**Respuesta: (B) 3**
