---
order: 6
difficulty: medium
lesson: 01-what-is-a-log
choices: ["12","19","20","21","40"]
answer: C
mistakes:
  A: "Revisa el logaritmo de 3. Es más o menos 0.477, no 0.3."
  B: "Esa es la parte entera del logaritmo. Suma 1."
  D: "Revisa la multiplicación: 40 × 0.477 es más o menos 19.08."
  E: "Multiplicar por 3 no siempre agrega una cifra."
verify: "String(3n ** 40n).length"
---

¿Cuántas cifras tiene $3^{40}$? Usa $\log 3 \approx 0.477$.

## Hint

Calcula $\log 3^{40} = 40 \log 3$.

## Hint 2

Toma la parte entera del logaritmo y suma 1.

## Solution

**Paso 1.** $\log 3^{40} = 40 \times 0.477 = 19.08$.

**Paso 2.** La parte entera es 19, así que $3^{40}$ tiene 20 cifras.

**Respuesta: (C) 20**
