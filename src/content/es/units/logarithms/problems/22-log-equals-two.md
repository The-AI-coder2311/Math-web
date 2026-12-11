---
order: 22
difficulty: easy
lesson: 03-log-equations
choices: ["5","9","10","13","85"]
answer: D
mistakes:
  A: "Eso hace que x − 4 = 1, cuyo logaritmo es 0."
  B: "Eso es x − 4. Suma 4 para obtener x."
  C: "Eso hace que x − 4 = 6. Lo de adentro debe ser 3² = 9."
  E: "Eso usa 3⁴. La ecuación dice que el logaritmo es 2."
verify: "range(5, 200).find((x) => Math.abs(Math.log(x - 4) / Math.log(3) - 2) < 1e-12)"
---

Resuelve $\log_3(x - 4) = 2$.

## Hint

Reescribe la ecuación logarítmica como una ecuación de exponentes.

## Hint 2

$x - 4 = 3^2$.

## Solution

**Paso 1.** $\log_3(x - 4) = 2$ significa $x - 4 = 3^2 = 9$.

**Paso 2.** Así que $x = 13$.

**Respuesta: (D) 13**
