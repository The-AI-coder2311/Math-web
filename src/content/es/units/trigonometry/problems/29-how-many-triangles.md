---
order: 29
difficulty: medium
lesson: 03-law-of-sines-cosines
choices: ["0","1","2","3","infinitos"]
answer: C
mistakes:
  A: "El lado a es más largo que la altura b sen A = 4, así que alcanza el otro lado."
  B: "El lado a es más corto que b, así que puede girar a dos posiciones distintas."
  D: "Dos ángulos tienen $\\sin B = \\frac{2}{3}$, así que hay a lo más dos triángulos."
  E: "Dos lados y un ángulo fijan el triángulo, salvo por las dos opciones del ángulo B."
verify: "[Math.asin(8 * Math.sin(Math.PI / 6) / 6), Math.PI - Math.asin(8 * Math.sin(Math.PI / 6) / 6)].filter((B) => B + Math.PI / 6 < Math.PI - 1e-9).length"
---

¿Cuántos triángulos distintos tienen $a = 6$, $b = 8$ y ángulo $A = 30°$, donde $a$ es el lado frente al ángulo $A$ y $b$ es el lado frente al ángulo $B$?

## Hint

Usa la Ley de los Senos para encontrar $\sin B$.

## Hint 2

$\sin B = \frac{8 \sin 30°}{6} = \frac{2}{3}$. ¿Cuántos ángulos tienen ese seno, y caben ambos en un triángulo con $A = 30°$?

## Solution

**Paso 1.** $\sin B = \frac{8 \times \frac{1}{2}}{6} = \frac{2}{3}$. Así que $B \approx 41.8°$ o $B \approx 138.2°$.

**Paso 2.** Los dos funcionan, porque $30° + 138.2° < 180°$. Así que hay 2 triángulos.

**Respuesta: (C) 2**
