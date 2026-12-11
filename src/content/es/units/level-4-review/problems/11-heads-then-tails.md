---
order: 11
difficulty: medium
from: expected-value/02-states-and-recursion
choices: ["2","3","4","6","8"]
answer: C
mistakes:
  A: "Ese es el menor número posible de lanzamientos. En promedio se necesitan más."
  B: "Plantea otra vez los estados. Desde \"el último fue cara\", esperas 2 lanzamientos más para una cruz."
  D: "Esa es la espera de dos caras seguidas. En CX, un fallo conserva tu avance."
  E: "Esa es la espera de un patrón de tres lanzamientos como CXX. Aquí el patrón mide solo dos."
verify: "Math.round(((s) => { for (let t = 0; t < 4000; t++) s = [1 + s[1] / 2 + s[0] / 2, 1 + s[1] / 2]; return s[0]; })([0, 0]))"
---

Lanzas una moneda justa hasta que ves una cara seguida inmediatamente de una cruz. ¿Cuál es el número esperado de lanzamientos?

## Hint

Usa dos estados: sin avance, y "el último fue cara".

## Hint 2

Desde "el último fue cara", una cara te deja ahí, así que $b = 1 + \frac{1}{2}b$.

## Solution

Desde "el último fue cara", $b = 1 + \frac{1}{2}b$, así que $b = 2$. Desde el inicio, $a = 1 + \frac{1}{2}b + \frac{1}{2}a$, así que $a = 2 + b = 4$.

**Respuesta: (C) 4**
