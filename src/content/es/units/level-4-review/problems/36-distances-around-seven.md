---
order: 36
difficulty: hard
from: complex-numbers/03-roots-of-unity
choices: ["6","7","12","13","14"]
answer: E
mistakes:
  A: "Eso cuenta cada distancia como 1. Son los lados y las diagonales de un heptágono, así que son distintas."
  B: "Ese es el producto $|1 - \\omega||1 - \\omega^2| \\cdots |1 - \\omega^6|$, no la suma de los cuadrados."
  C: "Eso es $6 \\times 2$. Dejaste fuera los términos con coseno. Suman $-1$, lo que agrega 2 más."
  D: "Eso es $12 + 1$. Cada cuadrado tiene $-2\\cos$, así que los cosenos agregan $-2(-1) = 2$, no 1."
verify: "Math.round(sum(range(1, 6).map((k) => (1 - Math.cos((2 * Math.PI * k) / 7)) ** 2 + Math.sin((2 * Math.PI * k) / 7) ** 2)))"
---

Las siete raíces séptimas de la unidad son $1, \omega, \omega^2, \ldots, \omega^6$. ¿Cuánto suman las distancias al cuadrado de 1 a cada una de las otras seis, $|1 - \omega|^2 + |1 - \omega^2|^2 + \cdots + |1 - \omega^6|^2$?

## Hint

Escribe $\omega^k = \cos\theta_k + i\sin\theta_k$. ¿Cuánto es $|1 - \omega^k|^2$?

## Hint 2

$|1 - \omega^k|^2 = (1 - \cos\theta_k)^2 + \sin^2\theta_k = 2 - 2\cos\theta_k$. Los cosenos de las siete raíces suman 0.

## Solution

**Paso 1.** Para cada $k$, $|1 - \omega^k|^2 = (1 - \cos\theta_k)^2 + \sin^2\theta_k = 2 - 2\cos\theta_k$.

**Paso 2.** Las siete raíces suman 0, así que sus partes reales también. Sin la raíz 1, los seis cosenos suman $-1$.

**Paso 3.** La suma es $6 \times 2 - 2(-1) = 14$.

**Respuesta: (E) 14**
