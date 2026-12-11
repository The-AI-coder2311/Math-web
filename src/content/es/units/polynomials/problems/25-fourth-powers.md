---
order: 25
difficulty: medium
lesson: 03-building-new-polynomials
choices: ["14","24","32","34","36"]
answer: D
mistakes:
  A: "Ese es p₃. Avanza un paso más."
  B: "Revisa p₂. Es 2² − 2 × (−1) = 6."
  C: "Revisa el signo de la recurrencia. Para x² − 2x − 1 es pₙ = 2pₙ₋₁ + pₙ₋₂."
  E: "Eso es p₂ al cuadrado. Usa la recurrencia, o resta 2(rs)² = 2."
verify: "Math.round((1 + Math.sqrt(2)) ** 4 + (1 - Math.sqrt(2)) ** 4)"
---

Sean $r$ y $s$ las raíces de $x^2 - 2x - 1$. ¿Cuánto es $r^4 + s^4$?

## Hint

Cada raíz cumple $r^2 = 2r + 1$.

## Hint 2

Así que $p_n = 2p_{n-1} + p_{n-2}$, con $p_0 = 2$ y $p_1 = 2$.

## Solution

**Paso 1.** $p_2 = 2 \times 2 + 2 = 6$, $p_3 = 2 \times 6 + 2 = 14$, $p_4 = 2 \times 14 + 6 = 34$.

**Respuesta: (D) 34**

## Another way

$r^4 + s^4 = (r^2 + s^2)^2 - 2(rs)^2 = 36 - 2 = 34$.
