---
order: 24
difficulty: medium
lesson: 03-building-new-polynomials
choices: ["40","48","52","56","64"]
answer: C
mistakes:
  A: "Revisa la recurrencia: p₃ = 4 × p₂ − p₁, con p₂ = 14."
  B: "Tal vez usaste p₂ = 12. Es 4² − 2 × 1 = 14."
  D: "Eso es 4 × 14. Resta p₁ = 4."
  E: "Esa es la suma de las raíces al cubo, 4³."
verify: "Math.round((2 + Math.sqrt(3)) ** 3 + (2 - Math.sqrt(3)) ** 3)"
---

Sean $r$ y $s$ las raíces de $x^2 - 4x + 1$. ¿Cuánto es $r^3 + s^3$?

## Hint

Cada raíz cumple $r^2 = 4r - 1$. Eso da una regla para $p_n = r^n + s^n$.

## Hint 2

$p_n = 4p_{n-1} - p_{n-2}$, con $p_0 = 2$ y $p_1 = 4$.

## Solution

**Paso 1.** Usa $p_n = 4p_{n-1} - p_{n-2}$ con $p_0 = 2$ y $p_1 = 4$.

**Paso 2.** $p_2 = 16 - 2 = 14$ y $p_3 = 4 \times 14 - 4 = 52$.

**Respuesta: (C) 52**

## Another way

$r^3 + s^3 = (r + s)^3 - 3rs(r + s) = 64 - 12 = 52$.
