---
order: 14
difficulty: medium
lesson: 02-log-rules
choices: ["$\\frac{1}{4}$","$\\frac{1}{3}$","$\\frac{1}{2}$","$\\frac{2}{3}$","$\\frac{3}{4}$"]
answer: E
mistakes:
  A: "Cambia a base 2: 16 es 2⁴ y 8 es 2³."
  B: "Revisa el numerador: log₂ 8 = 3, no 1."
  C: "Eso es log₁₆ 4. Aquí el número es 8."
  D: "Revisa el denominador: log₂ 16 = 4."
verify: "toFraction(Math.log(8) / Math.log(16))"
---

¿Cuánto es $\log_{16} 8$?

## Hint

Cambia a base 2.

## Hint 2

$\log_{16} 8 = \frac{\log_2 8}{\log_2 16}$.

## Solution

**Paso 1.** $\log_{16} 8 = \frac{\log_2 8}{\log_2 16} = \frac{3}{4}$.

**Comprueba:** $16^{3/4}$ es la raíz cuarta de 16, al cubo, que es $2^3 = 8$.

**Respuesta: (E) $\frac{3}{4}$**
