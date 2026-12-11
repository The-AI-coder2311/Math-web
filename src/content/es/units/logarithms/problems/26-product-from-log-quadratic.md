---
order: 26
difficulty: medium
lesson: 03-log-equations
choices: ["5","6","12","32","64"]
answer: D
mistakes:
  A: "Esa es la suma de los valores de log₂ x. Conviértelos a x."
  B: "Ese es el producto de los valores de log₂ x. Primero conviértelos a x."
  C: "Eso suma 4 y 8. La pregunta pide el producto."
  E: "Eso es 8 × 8. Las dos soluciones son 4 y 8."
verify: "range(1, 1000).filter((x) => Math.abs(Math.log2(x) ** 2 - 5 * Math.log2(x) + 6) < 1e-9).reduce((p, x) => p * x, 1)"
---

¿Cuál es el producto de todas las soluciones de $(\log_2 x)^2 - 5\log_2 x + 6 = 0$?

## Hint

Sea $u = \log_2 x$.

## Hint 2

$u^2 - 5u + 6 = 0$ da $u = 2$ o $u = 3$.

## Solution

**Paso 1.** Con $u = \log_2 x$: $(u - 2)(u - 3) = 0$, así que $u = 2$ o $u = 3$.

**Paso 2.** Así que $x = 4$ o $x = 8$, y el producto es 32.

**Un atajo:** el producto de las soluciones es $2^{u_1 + u_2} = 2^5 = 32$, usando la suma de Vieta.

**Respuesta: (D) 32**
