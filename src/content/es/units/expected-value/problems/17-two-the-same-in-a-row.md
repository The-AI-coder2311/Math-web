---
order: 17
difficulty: medium
lesson: 02-states-and-recursion
choices: ["2","3","$\\frac{7}{2}$","4","6"]
answer: B
mistakes:
  A: "Dos es lo menos que podrías necesitar. En promedio se necesitan más."
  C: "Después del primer lanzamiento, cada nuevo lanzamiento coincide con el anterior con probabilidad un medio."
  D: "Esa es la espera de cara y luego cruz. Aquí cualquier pareja igual termina."
  E: "Esa es la espera de dos caras seguidas. Dos cruces seguidas también terminan este juego."
verify: "Math.round(((s) => { for (let t = 0; t < 4000; t++) s = [1 + s[1], 1 + s[1] / 2]; return s[0]; })([0, 0]))"
---

Lanzas una moneda justa hasta que dos lanzamientos seguidos coinciden, ya sea dos caras o dos cruces. ¿Cuál es el número esperado de lanzamientos?

## Hint

El primer lanzamiento nunca termina el juego. ¿Con qué probabilidad lo termina cada lanzamiento siguiente?

## Hint 2

Cada lanzamiento después del primero coincide con el anterior con probabilidad un medio.

## Solution

**Paso 1.** El primer lanzamiento inicia el juego. Después, cada lanzamiento coincide con el anterior con probabilidad $\frac{1}{2}$, sin importar lo que pasó antes.

**Paso 2.** Así que después del primero esperas $\frac{1}{1/2} = 2$ lanzamientos más, para un total de $1 + 2 = 3$.

**Respuesta: (B) 3**
