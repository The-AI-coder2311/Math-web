---
order: 21
difficulty: easy
lesson: 03-log-equations
choices: ["-1","0","2","5","29"]
answer: C
mistakes:
  A: "Revisa: 2 a la 2 es 4, no 32."
  B: "$2^3 = 8$, no 32."
  D: "Eso hace que el exponente x + 3 sea 8. El exponente debe ser 5."
  E: "Eso trata la ecuación como x + 3 = 32. Iguala los exponentes."
verify: "range(-10, 10).find((x) => 2 ** (x + 3) === 32)"
---

Resuelve $2^{x + 3} = 32$.

## Hint

Escribe 32 como potencia de 2.

## Hint 2

$2^{x + 3} = 2^5$.

## Solution

**Paso 1.** $32 = 2^5$, así que $x + 3 = 5$.

**Paso 2.** Así que $x = 2$.

**Respuesta: (C) 2**
