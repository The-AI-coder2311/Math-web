---
order: 5
difficulty: medium
lesson: 01-what-is-a-log
choices: ["15","16","17","25","50"]
answer: B
mistakes:
  A: "Esa es la parte entera del logaritmo. Suma 1 para contar cifras."
  C: "Revisa el logaritmo: 50 × 0.301 es más o menos 15.05, no 16.05."
  D: "Esa es la mitad de 50. Usa log 2 ≈ 0.301."
  E: "Duplicar agrega una cifra solo unas 3 de cada 10 veces, no siempre."
verify: "String(2n ** 50n).length"
---

¿Cuántas cifras tiene $2^{50}$? Usa $\log 2 \approx 0.301$.

## Hint

El número de cifras de $N$ es la parte entera de $\log N$, más 1.

## Hint 2

$\log 2^{50} = 50 \log 2$.

## Solution

**Paso 1.** $\log 2^{50} = 50 \times 0.301 = 15.05$.

**Paso 2.** La parte entera es 15, así que $2^{50}$ tiene 16 cifras. Es más o menos $1.1 \times 10^{15}$.

**Respuesta: (B) 16**
