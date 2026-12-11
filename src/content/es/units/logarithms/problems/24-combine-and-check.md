---
order: 24
difficulty: medium
lesson: 03-log-equations
choices: ["-9","-3","3","9","27"]
answer: C
mistakes:
  A: "Eso resuelve la cuadrática pero deja log₃ x sin definir. Revisa cada respuesta."
  B: "Revisa la factorización: x² + 6x − 27 = (x + 9)(x − 3)."
  D: "Eso hace que x(x + 6) = 135, no 27."
  E: "Eso trata la ecuación como x = 3³. Primero junta los logaritmos."
verify: "range(1, 100).find((x) => Math.abs(Math.log(x) / Math.log(3) + Math.log(x + 6) / Math.log(3) - 3) < 1e-9)"
---

Resuelve $\log_3 x + \log_3(x + 6) = 3$.

## Hint

Junta los logaritmos con la regla del producto.

## Hint 2

$x(x + 6) = 27$. Resuelve y revisa qué respuestas dejan los logaritmos definidos.

## Solution

**Paso 1.** $\log_3\big(x(x + 6)\big) = 3$, así que $x^2 + 6x = 27$.

**Paso 2.** $x^2 + 6x - 27 = (x + 9)(x - 3) = 0$, así que $x = 3$ o $x = -9$.

**Paso 3.** $x = -9$ necesitaría $\log_3(-9)$, que no existe. Así que $x = 3$. Comprueba: $\log_3 3 + \log_3 9 = 1 + 2 = 3$.

**Respuesta: (C) 3**
