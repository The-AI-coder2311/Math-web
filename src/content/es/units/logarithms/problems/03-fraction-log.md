---
order: 3
difficulty: easy
lesson: 01-what-is-a-log
choices: ["$\\frac{2}{3}$","$\\frac{5}{4}$","$\\frac{3}{2}$","2","5"]
answer: C
mistakes:
  A: "Eso es $\\log_{125} 25$. Aquí la base es 25."
  B: "Escribe los dos números como potencias de 5 y compara los exponentes."
  D: "$25^2 = 625$, que es demasiado."
  E: "Eso es 125 ÷ 25. Un logaritmo pide una potencia."
verify: "toFraction(Math.log(125) / Math.log(25))"
---

¿Cuánto es $\log_{25} 125$?

## Hint

Escribe 25 y 125 como potencias de 5.

## Hint 2

$25^y = 125$ se vuelve $5^{2y} = 5^3$.

## Solution

**Paso 1.** $25 = 5^2$ y $125 = 5^3$. Necesitamos $5^{2y} = 5^3$.

**Paso 2.** Así que $2y = 3$ y $y = \frac{3}{2}$.

**Respuesta: (C) $\frac{3}{2}$**
