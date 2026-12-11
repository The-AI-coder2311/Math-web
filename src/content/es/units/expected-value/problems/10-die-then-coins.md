---
order: 10
difficulty: medium
lesson: 01-expected-value-tools
choices: ["1","$\\frac{3}{2}$","$\\frac{7}{4}$","3","$\\frac{7}{2}$"]
answer: C
mistakes:
  A: "Cada lanzamiento da cara la mitad de las veces, pero lanzas 3.5 veces en promedio, no 2."
  B: "Tal vez usaste 3 como resultado promedio del dado. Un dado promedia 3.5."
  D: "Esa es la mitad de 6, el resultado más alto. Usa el resultado promedio."
  E: "Ese es el número esperado de lanzamientos. Solo la mitad son cara."
verify: "toFraction(sum(range(1, 6).map((n) => n / 2)) / 6)"
---

Lanzas un dado justo y luego lanzas una moneda justa tantas veces como el número que salió. ¿Cuál es el número esperado de caras?

## Hint

Si sale $n$, esperas $\frac{n}{2}$ caras.

## Hint 2

Promedia $\frac{n}{2}$ sobre los seis resultados posibles.

## Solution

**Paso 1.** Si sale $n$, el número esperado de caras es $\frac{n}{2}$.

**Paso 2.** Promedia sobre los seis resultados: $\frac{1}{6} \times \frac{1 + 2 + 3 + 4 + 5 + 6}{2} = \frac{1}{6} \times \frac{21}{2} = \frac{7}{4}$.

**Paso 3.** En palabras: esperas 3.5 lanzamientos de moneda, y la mitad son cara.

**Respuesta: (C) $\frac{7}{4}$**
