---
order: 21
difficulty: medium
lesson: 02-states-and-recursion
choices: ["5","6","7","12","36"]
answer: C
mistakes:
  A: "Necesitas al menos 2 lanzamientos, y no es probable coincidir en el segundo."
  B: "Eso cuenta solo los lanzamientos después del primero. Suma el primero."
  D: "Eso duplica 6. Después del primer lanzamiento esperas 6 más, no 12."
  E: "Ese es el número de parejas ordenadas de resultados, no un tiempo de espera."
verify: "Math.round(1 + sum(range(1, 500).map((k) => k * (5 / 6) ** (k - 1) / 6)))"
---

Lanzas un dado justo hasta que sale el mismo número dos veces seguidas. ¿Cuál es el número esperado de lanzamientos?

## Hint

El primer lanzamiento no puede terminar el juego. ¿Con qué probabilidad lo termina cada lanzamiento siguiente?

## Hint 2

Cada lanzamiento después del primero coincide con el anterior con probabilidad un sexto.

## Solution

**Paso 1.** Después del primer lanzamiento, cada lanzamiento coincide con el anterior con probabilidad $\frac{1}{6}$, sin importar lo que pasó antes.

**Paso 2.** Así que después del primero esperas 6 lanzamientos más, para un total de $1 + 6 = 7$.

**Respuesta: (C) 7**
