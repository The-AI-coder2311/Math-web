---
order: 25
difficulty: medium
lesson: 03-log-equations
choices: ["1","2","3","6","8"]
answer: C
mistakes:
  A: "Esa es solo una solución. Encuentra las dos y súmalas."
  B: "Esa es solo la otra solución. Suma las dos."
  D: "Esa es la suma de los valores de 2ˣ. Primero conviértelos a x."
  E: "Ese es el producto de los valores de 2ˣ. Conviértelos a x."
verify: "sum(range(-10, 10).filter((x) => 4 ** x - 6 * 2 ** x + 8 === 0))"
---

¿Cuánto suman todas las soluciones de $4^x - 6 \cdot 2^x + 8 = 0$?

## Hint

Sea $u = 2^x$. Entonces $4^x = u^2$.

## Hint 2

$u^2 - 6u + 8 = 0$ da $u = 2$ o $u = 4$.

## Solution

**Paso 1.** Con $u = 2^x$, la ecuación es $u^2 - 6u + 8 = (u - 2)(u - 4) = 0$.

**Paso 2.** $2^x = 2$ da $x = 1$, y $2^x = 4$ da $x = 2$.

**Paso 3.** La suma es 3.

**Respuesta: (C) 3**
