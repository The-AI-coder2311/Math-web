---
order: 18
difficulty: hard
lesson: 02-states-and-recursion
choices: ["8","10","12","14","16"]
answer: B
mistakes:
  A: "Esa es la respuesta para CCX. En CXC, un fallo después de CX te regresa al inicio."
  C: "Revisa el estado después de C X. Una cruz ahí borra todo el avance, pero una cara después de C te deja en C."
  D: "Esa es la espera de tres caras seguidas."
  E: "Revisa el estado después de C. Una cara ahí conserva tu avance, porque esa nueva cara vuelve a empezar CXC."
verify: "Math.round(((s) => { for (let t = 0; t < 5000; t++) s = [1 + s[1] / 2 + s[0] / 2, 1 + s[2] / 2 + s[1] / 2, 1 + s[0] / 2]; return s[0]; })([0, 0, 0]))"
---

Lanzas una moneda justa hasta que aparece el patrón cara, cruz, cara en tres lanzamientos seguidos. ¿Cuál es el número esperado de lanzamientos?

## Hint

Usa tres estados: sin avance, "termina en C" y "termina en C X".

## Hint 2

Desde "termina en C", una cara te deja en "termina en C". Desde "termina en C X", una cruz te manda a sin avance.

## Solution

**Paso 1.** Sean $a$, $b$, $c$ los lanzamientos esperados que faltan desde sin avance, desde "termina en C" y desde "termina en C X":

$$a = 1 + \tfrac{1}{2}b + \tfrac{1}{2}a, \quad b = 1 + \tfrac{1}{2}c + \tfrac{1}{2}b, \quad c = 1 + \tfrac{1}{2} \times 0 + \tfrac{1}{2}a$$

**Paso 2.** Las dos primeras ecuaciones dan $a = 2 + b$ y $b = 2 + c$, así que $a = 4 + c = 5 + \frac{1}{2}a$.

**Paso 3.** Entonces $\frac{1}{2}a = 5$ y $a = 10$.

**Respuesta: (B) 10**
