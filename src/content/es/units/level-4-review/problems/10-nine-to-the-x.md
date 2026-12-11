---
order: 10
difficulty: medium
from: logarithms/03-log-equations
choices: ["-1","0","$\\frac{1}{2}$","1"]
answer: D
mistakes:
  A: "Revisa las soluciones: 3ˣ = 1 y 3ˣ = 3 dan x = 0 y x = 1."
  B: "Esa es una solución. Suma las dos."
  C: "Convierte cada valor de u a x antes de sumar."
verify: "sum(range(-10, 10).filter((x) => 9 ** x - 4 * 3 ** x + 3 === 0))"
---

¿Cuánto suman todas las soluciones de $9^x - 4 \cdot 3^x + 3 = 0$?

## Hint

Sea $u = 3^x$, así que $9^x = u^2$.

## Hint 2

$u^2 - 4u + 3 = 0$ da $u = 1$ o $u = 3$.

## Solution

Con $u = 3^x$: $(u - 1)(u - 3) = 0$. Entonces $3^x = 1$ da $x = 0$, y $3^x = 3$ da $x = 1$. La suma es 1.

**Respuesta: (D) 1**
