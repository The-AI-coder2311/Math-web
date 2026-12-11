---
order: 7
difficulty: hard
lesson: 01-expected-value-tools
choices: ["1","2","$\\frac{5}{2}$","3","4"]
answer: B
mistakes:
  A: "Ese es el número esperado de rojas antes de la primera azul. Cuenta también la azul."
  C: "Esa es la respuesta si regresaras cada canica. Aquí no se regresan, así que la azul se vuelve más probable."
  D: "Ese es el número de canicas rojas. Casi siempre sale una azul antes que las tres rojas."
  E: "Ese es el mayor número de extracciones que podrías necesitar."
verify: "sum(perms([0, 0, 0, 1, 1]).map((p) => p.indexOf(1) + 1)) / 120"
---

Una bolsa tiene 3 canicas rojas y 2 azules. Sacas canicas una por una sin regresarlas, hasta que sacas una azul. ¿Cuál es el número esperado de extracciones?

## Hint

Cuenta las canicas rojas que salen antes de la primera azul, y luego suma 1 por la azul.

## Hint 2

Cada canica roja sale antes de las dos azules con probabilidad $\frac{1}{3}$, porque es igual de probable que sea la primera, segunda o tercera entre ella y las dos azules.

## Solution

**Paso 1.** Usa la linealidad con una pieza por cada canica roja: ¿salió esta roja antes de las dos azules? Entre una roja y las dos azules, cada una es igual de probable que salga primero, así que la probabilidad es $\frac{1}{3}$.

**Paso 2.** El número esperado de rojas antes de la primera azul es $3 \times \frac{1}{3} = 1$.

**Paso 3.** Suma la extracción de la azul: $1 + 1 = 2$.

**Respuesta: (B) 2**

## Another way

Haz la lista. La primera azul sale en la extracción 1 con probabilidad $\frac{2}{5}$, en la 2 con $\frac{3}{10}$, en la 3 con $\frac{1}{5}$ y en la 4 con $\frac{1}{10}$. Entonces $\frac{2}{5} + \frac{6}{10} + \frac{3}{5} + \frac{4}{10} = 2$.
