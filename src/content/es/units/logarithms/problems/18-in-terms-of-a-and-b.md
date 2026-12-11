---
order: 18
difficulty: hard
lesson: 02-log-rules
choices: ["$\\frac{a + 2b}{2a + b}$","$\\frac{2a + b}{a + 2b}$","$\\frac{a + 2b}{a + b}$","$a + 2b - 2a - b$","$\\frac{2b}{a}$"]
answer: A
mistakes:
  B: "Eso es log₁₈ 12, al revés de lo que quieres."
  C: "Revisa el denominador: 12 = 2² × 3, así que log 12 = 2a + b."
  D: "Eso es log(18/12), una resta. El cambio de base divide."
  E: "Factoriza completamente los dos números: 18 = 2 × 3² y 12 = 2² × 3."
verify: "((a, b) => [[\"\\\\frac{a + 2b}{2a + b}\", (a + 2 * b) / (2 * a + b)], [\"\\\\frac{2a + b}{a + 2b}\", (2 * a + b) / (a + 2 * b)], [\"\\\\frac{a + 2b}{a + b}\", (a + 2 * b) / (a + b)], [\"a + 2b - 2a - b\", a + 2 * b - 2 * a - b], [\"\\\\frac{2b}{a}\", (2 * b) / a]].find(([, x]) => Math.abs(x - Math.log(18) / Math.log(12)) < 1e-12)[0])(Math.log10(2), Math.log10(3))"
---

Sean $a = \log 2$ y $b = \log 3$. ¿Qué expresión es igual a $\log_{12} 18$?

## Hint

Cambia a base 10 y luego factoriza 18 y 12 en doses y treses.

## Hint 2

$18 = 2 \times 3^2$ y $12 = 2^2 \times 3$.

## Solution

**Paso 1.** $\log_{12} 18 = \frac{\log 18}{\log 12}$.

**Paso 2.** $\log 18 = \log 2 + 2\log 3 = a + 2b$ y $\log 12 = 2\log 2 + \log 3 = 2a + b$.

**Paso 3.** Así que $\log_{12} 18 = \frac{a + 2b}{2a + b}$.

**Respuesta: (A) $\frac{a + 2b}{2a + b}$**
