---
order: 30
difficulty: hard
from: polynomials/01-remainder-and-factor
choices: ["18","22","34","40","46"]
answer: D
mistakes:
  A: "Ese es el siguiente salto, 18, no el siguiente valor. Súmalo a 22."
  B: "Ese es el residuo en x = 3. El polinomio residuo sigue cambiando después."
  C: "Eso deja el salto en 12. En un cuadrático, los saltos crecen siempre lo mismo: 6, 12, 18."
  E: "Eso duplica el salto a 24. En un cuadrático, los saltos crecen de 6 en 6, no al doble."
verify: "((x) => (4 * ((x - 2) * (x - 3))) / 2 + (10 * ((x - 1) * (x - 3))) / -1 + (22 * ((x - 1) * (x - 2))) / 2)(4)"
---

Un polinomio $P(x)$ deja residuo 4 al dividirlo entre $x - 1$, residuo 10 al dividirlo entre $x - 2$ y residuo 22 al dividirlo entre $x - 3$. Sea $R(x)$ el residuo al dividir $P(x)$ entre $(x - 1)(x - 2)(x - 3)$. ¿Cuánto es $R(4)$?

## Hint

$R(x)$ tiene grado a lo más 2. ¿Cuánto valen $R(1)$, $R(2)$ y $R(3)$?

## Hint 2

Escribe $P(x) = (x - 1)(x - 2)(x - 3)Q(x) + R(x)$ y sustituye $x = 1, 2, 3$. Entonces $R(1) = 4$, $R(2) = 10$ y $R(3) = 22$.

## Solution

**Paso 1.** Escribe $P(x) = (x - 1)(x - 2)(x - 3)Q(x) + R(x)$, donde $R$ tiene grado a lo más 2. En $x = 1, 2, 3$ la primera parte vale 0, así que $R(1) = 4$, $R(2) = 10$ y $R(3) = 22$.

**Paso 2.** Sea $R(x) = ax^2 + bx + c$. Restando las ecuaciones por parejas: $3a + b = 6$ y $5a + b = 12$. Así que $a = 3$, $b = -3$ y $c = 4$.

**Paso 3.** Entonces $R(4) = 3 \cdot 16 - 3 \cdot 4 + 4 = 40$.

**Respuesta: (D) 40**

## Another way

Los valores 4, 10, 22 suben de 6 y luego de 12. En un cuadrático los saltos crecen siempre lo mismo, así que el siguiente salto es 18 y $R(4) = 22 + 18 = 40$.
