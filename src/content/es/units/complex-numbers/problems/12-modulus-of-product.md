---
order: 12
difficulty: easy
lesson: 02-complex-plane
choices: ["14","25","48","50","100"]
answer: D
mistakes:
  A: "Eso suma 4 y 10. Los módulos se multiplican."
  B: "Eso es 5 × 5. El segundo número tiene módulo 10."
  C: "Primero encuentra cada módulo: 5 y 10."
  E: "Eso es 10², no 5 × 10."
verify: "Math.round(Math.hypot(...cprod([[3, 4], [8, -6]])))"
---

¿Cuánto es $|(3 + 4i)(8 - 6i)|$?

## Hint

El módulo de un producto es el producto de los módulos.

## Hint 2

$|3 + 4i| = 5$ y $|8 - 6i| = 10$.

## Solution

**Paso 1.** $|3 + 4i| = 5$ y $|8 - 6i| = 10$.

**Paso 2.** El módulo del producto es $5 \times 10 = 50$.

**Respuesta: (D) 50**
