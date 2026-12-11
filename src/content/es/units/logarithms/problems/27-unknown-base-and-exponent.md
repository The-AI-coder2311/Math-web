---
order: 27
difficulty: hard
lesson: 03-log-equations
choices: ["$\\frac{1}{3}$","1","3","9","27"]
answer: C
mistakes:
  A: "Esa es una de las soluciones. Multiplica las dos."
  B: "Eso pasaría si los logaritmos fueran opuestos. Aquí son 2 y −1, que suman 1."
  D: "Esa es una de las soluciones. Multiplícala por la otra, 1/3."
  E: "Eso es 9 × 3. Las dos soluciones son 9 y 1/3."
verify: "toFraction(range(1, 9999).map((k) => k / 27).filter((x) => Math.abs(x ** (Math.log(x) / Math.log(3)) - 9 * x) < 1e-6).reduce((p, x) => p * x, 1))"
---

¿Cuál es el producto de todas las soluciones positivas de $x^{\log_3 x} = 9x$?

## Hint

Saca $\log_3$ de ambos lados.

## Hint 2

$(\log_3 x)^2 = 2 + \log_3 x$. Sea $u = \log_3 x$.

## Solution

**Paso 1.** Sacando $\log_3$ de ambos lados: $(\log_3 x)^2 = \log_3 9 + \log_3 x = 2 + \log_3 x$.

**Paso 2.** Con $u = \log_3 x$: $u^2 - u - 2 = (u - 2)(u + 1) = 0$, así que $u = 2$ o $u = -1$.

**Paso 3.** Así que $x = 9$ o $x = \frac{1}{3}$, y el producto es 3.

**Respuesta: (C) 3**
