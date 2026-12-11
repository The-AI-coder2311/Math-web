---
order: 3
difficulty: easy
lesson: 01-expected-value-tools
choices: ["$\\frac{3}{2}$","2","$\\frac{5}{2}$","3","6"]
answer: D
mistakes:
  A: "Eso es $\\frac{1}{p}$ con $p = \\frac{2}{3}$, la probabilidad de fallar. Usa la probabilidad de éxito."
  B: "Eso cuenta los fallos antes del primer éxito. Suma el lanzamiento que sí funciona."
  C: "Usa la regla del tiempo de espera: uno entre la probabilidad de éxito."
  E: "Esa sería la espera de un 6 solo. Un 5 también termina la espera."
verify: "Math.round(sum(range(1, 400).map((k) => k * (2 / 3) ** (k - 1) / 3)))"
---

Lanzas un dado justo hasta que sale un 5 o un 6. ¿Cuántos lanzamientos esperas hacer, incluido el último?

## Hint

¿Cuál es la probabilidad de que un lanzamiento termine la espera?

## Hint 2

Si cada intento tiene éxito con probabilidad $p$, el número esperado de intentos es $\frac{1}{p}$.

## Solution

**Paso 1.** Cada lanzamiento tiene éxito con probabilidad $\frac{2}{6} = \frac{1}{3}$.

**Paso 2.** La regla del tiempo de espera da $\frac{1}{p} = 3$ lanzamientos.

**Respuesta: (D) 3**

## Another way

Llama $E$ a la respuesta. Siempre hay un lanzamiento, y con probabilidad $\frac{2}{3}$ vuelves a empezar: $E = 1 + \frac{2}{3}E$, así que $E = 3$.
