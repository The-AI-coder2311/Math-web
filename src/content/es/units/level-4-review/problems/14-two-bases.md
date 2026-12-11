---
order: 14
difficulty: medium
from: logarithms/02-log-rules
choices: ["8","16","32","64","256"]
answer: B
mistakes:
  A: "Compruébalo: $\\log_4 8 + \\log_{16} 8 = \\frac{3}{2} + \\frac{3}{4}$, no 3."
  C: "Compruébalo: $\\log_4 32 + \\log_{16} 32 = \\frac{5}{2} + \\frac{5}{4}$, no 3."
  D: "Eso es $4^3$, como si los dos logaritmos fueran base 4. Un logaritmo base 16 es la mitad del de base 4."
  E: "Eso hace que $\\log_4 x = 4$, así que la suma sería $4 + 2 = 6$."
verify: "range(1, 1000).find((x) => Math.abs(Math.log(x) / Math.log(4) + Math.log(x) / Math.log(16) - 3) < 1e-9)"
---

¿Qué número positivo $x$ cumple $\log_4 x + \log_{16} x = 3$?

## Hint

Escribe los dos logaritmos en la misma base. ¿Cómo se compara un logaritmo base 16 con uno base 4?

## Hint 2

Como $16 = 4^2$, $\log_{16} x = \frac{1}{2}\log_4 x$.

## Solution

**Paso 1.** Sea $L = \log_4 x$. Como $16 = 4^2$, $\log_{16} x = \frac{L}{2}$.

**Paso 2.** La ecuación queda $L + \frac{L}{2} = 3$, así que $\frac{3}{2}L = 3$ y $L = 2$.

**Paso 3.** Entonces $x = 4^2 = 16$. Comprueba: $\log_4 16 + \log_{16} 16 = 2 + 1 = 3$.

**Respuesta: (B) 16**
