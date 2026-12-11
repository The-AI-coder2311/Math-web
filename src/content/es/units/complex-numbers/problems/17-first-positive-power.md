---
order: 17
difficulty: hard
lesson: 02-complex-plane
choices: ["2","4","8","12","16"]
answer: C
mistakes:
  A: "$(1 + i)^2 = 2i$, que no es real."
  B: "$(1 + i)^4 = -4$, que es real pero negativo."
  D: "Funciona, pero una potencia más pequeña también funciona."
  E: "Funciona, pero no es la menor."
verify: "range(1, 30).find((n) => { const z = cprod(Array(n).fill([1, 1])); return Math.abs(z[1]) < 1e-9 && z[0] > 0; })"
---

¿Cuál es el menor entero positivo $n$ para el que $(1 + i)^n$ es un número real positivo?

## Hint

El ángulo de $(1 + i)^n$ es $45° \times n$.

## Hint 2

Un número real positivo tiene un ángulo múltiplo de $360°$.

## Solution

**Paso 1.** El ángulo de $(1 + i)^n$ es $45n$ grados.

**Paso 2.** Es un número real positivo cuando $45n$ es múltiplo de 360, así que el menor $n$ es 8. Entonces $(1 + i)^8 = 16$.

**Respuesta: (C) 8**
