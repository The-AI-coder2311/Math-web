---
order: 23
difficulty: easy
lesson: 03-log-equations
choices: ["$\\frac{1}{5}$","$\\frac{2}{3}$","1","$\\frac{5}{4}$","$\\frac{3}{2}$"]
answer: E
mistakes:
  A: "Eso es 25 ÷ 125. Escribe los dos números como potencias de 5."
  B: "Eso resuelve $125^x = 25$. Aquí la base es 25."
  C: "$25^1 = 25$, no 125."
  D: "Escribe 25 como 5² y 125 como 5³, y compara exponentes."
verify: "toFraction(Math.log(125) / Math.log(25))"
---

Resuelve $25^x = 125$.

## Hint

Escribe los dos lados como potencias de 5.

## Hint 2

$5^{2x} = 5^3$.

## Solution

**Paso 1.** $5^{2x} = 5^3$, así que $2x = 3$.

**Paso 2.** Así que $x = \frac{3}{2}$.

**Respuesta: (E) $\frac{3}{2}$**
