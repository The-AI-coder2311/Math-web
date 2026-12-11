---
order: 6
difficulty: medium
lesson: 01-imaginary-unit
choices: ["-26","-10","10","26","36"]
answer: C
mistakes:
  A: "Eso es −2 × 13. Suma el cuadrado de la suma, 36."
  B: "Revisa el signo: las raíces suman −6, y (−6)² = 36."
  D: "Eso suma 2 × 13. La identidad resta el doble del producto."
  E: "Ese es el cuadrado de la suma. Resta el doble del producto."
verify: "Math.round(sum(roots([1, 6, 13]).map((z) => cprod([z, z])[0])))"
---

¿Cuánto suman los cuadrados de las dos raíces de $x^2 + 6x + 13 = 0$?

## Hint

Puedes usar Vieta aunque las raíces no sean reales.

## Hint 2

$r^2 + s^2 = (r + s)^2 - 2rs$, con $r + s = -6$ y $rs = 13$.

## Solution

**Paso 1.** Por Vieta, $r + s = -6$ y $rs = 13$.

**Paso 2.** $r^2 + s^2 = 36 - 26 = 10$.

**Comprueba:** las raíces son $-3 \pm 2i$. Al cuadrado dan $5 \mp 12i$, y $5 + 5 = 10$.

**Respuesta: (C) 10**
