---
order: 30
difficulty: medium
lesson: 03-log-equations
choices: ["$\\frac{1}{3}$","$\\frac{2}{3}$","1","$\\frac{4}{3}$","2"]
answer: D
mistakes:
  A: "Revisa el lado derecho: 125² = 5⁶."
  B: "Revisa el exponente de 25ˣ⁺¹. Es 2(x + 1) = 2x + 2."
  C: "Con x = 1, el lado izquierdo es 5 × 625 = 5⁵, no 5⁶."
  E: "Tal vez olvidaste el +1 en el exponente de 25."
verify: "toFraction(range(1, 3000).map((k) => k / 300).find((x) => Math.abs(x * Math.log(5) + (x + 1) * Math.log(25) - 2 * Math.log(125)) < 1e-9))"
---

Resuelve $5^x \cdot 25^{x + 1} = 125^2$.

## Hint

Escribe cada número como potencia de 5.

## Hint 2

$5^x \cdot 5^{2x + 2} = 5^6$.

## Solution

**Paso 1.** $5^x \cdot 5^{2x + 2} = 5^{3x + 2}$ y $125^2 = 5^6$.

**Paso 2.** Así que $3x + 2 = 6$ y $x = \frac{4}{3}$.

**Respuesta: (D) $\frac{4}{3}$**
