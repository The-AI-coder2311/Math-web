---
order: 22
difficulty: hard
lesson: 02-states-and-recursion
choices: ["$\\frac{7}{6}$","$\\frac{49}{36}$","$\\frac{3}{2}$","2","3"]
answer: B
mistakes:
  A: "Ese es el número esperado desde una suma de 1. Tú empiezas en 0."
  C: "Revisa el estado con suma 0. Solo los resultados 1 y 2 te dejan corto de 3."
  D: "Casi todos los primeros lanzamientos llegan a 3 de inmediato, así que el promedio es bastante menor que 2."
  E: "Ese es el mayor número de lanzamientos que podrías necesitar, con tres 1."
verify: "toFraction((function E(t) { return t >= 3 ? 0 : 1 + sum(range(1, 6).map((x) => E(t + x))) / 6; })(0))"
---

Lanzas un dado justo una y otra vez, llevando la suma, y te detienes en cuanto la suma es 3 o más. ¿Cuál es el número esperado de lanzamientos?

## Hint

Sea $E_t$ el número esperado de lanzamientos que faltan cuando la suma es $t$. Empieza con $t = 2$.

## Hint 2

$E_2 = 1$, porque cualquier lanzamiento termina. Luego $E_1 = 1 + \frac{1}{6}E_2$, porque solo un 1 te deja corto.

## Solution

**Paso 1.** Desde una suma de 2, un lanzamiento más siempre termina: $E_2 = 1$.

**Paso 2.** Desde 1, solo un 1 te deja corto, en una suma de 2: $E_1 = 1 + \frac{1}{6} \times 1 = \frac{7}{6}$.

**Paso 3.** Desde 0, un 1 o un 2 te dejan corto:

$$E_0 = 1 + \frac{1}{6} \times \frac{7}{6} + \frac{1}{6} \times 1 = 1 + \frac{7}{36} + \frac{6}{36} = \frac{49}{36}$$

**Respuesta: (B) $\frac{49}{36}$**
