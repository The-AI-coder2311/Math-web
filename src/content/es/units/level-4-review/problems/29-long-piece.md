---
order: 29
difficulty: hard
from: expected-value/03-geometric-probability
choices: ["$\\frac{1}{4}$","$\\frac{1}{2}$","$\\frac{2}{3}$","$\\frac{3}{4}$"]
answer: D
mistakes:
  A: "Esa es la probabilidad de que todos los pedazos midan menos de 1/2. La pregunta pide lo contrario."
  B: "Dibuja el cuadrado: el triángulo donde ningún pedazo es largo tiene área 1/8 de 1/2."
  C: "Usa la regla del triángulo: ningún pedazo mide más de 1/2 con probabilidad 1/4."
verify: "toFraction(1 - (((n) => { let ok = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = (i + 0.5) / n, b = (j + 0.5) / n, x = Math.min(a, b), y = Math.max(a, b); if (x < 0.5 && y - x < 0.5 && 1 - y < 0.5) ok++; } return Math.round((ok / n / n) * 100) / 100; })(400)))"
---

Un palo de longitud 1 se rompe en dos puntos al azar. ¿Cuál es la probabilidad de que uno de los tres pedazos mida más de $\frac{1}{2}$?

## Hint

Primero encuentra la probabilidad de que ningún pedazo mida más de la mitad.

## Hint 2

Esa es la probabilidad de que los pedazos formen un triángulo, que es $\frac{1}{4}$.

## Solution

Los tres pedazos miden menos de $\frac{1}{2}$ con probabilidad $\frac{1}{4}$ (la condición del triángulo). Así que algún pedazo mide más con probabilidad $1 - \frac{1}{4} = \frac{3}{4}$.

**Respuesta: (D) $\frac{3}{4}$**
