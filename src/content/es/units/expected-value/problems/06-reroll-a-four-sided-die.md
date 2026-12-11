---
order: 6
difficulty: medium
lesson: 01-expected-value-tools
choices: ["$\\frac{5}{2}$","$\\frac{11}{4}$","3","$\\frac{13}{4}$","$\\frac{7}{2}$"]
answer: C
mistakes:
  A: "Ese es el valor de un lanzamiento sin volver a lanzar. Repetir con números bajos ayuda."
  B: "Eso sale de repetir solo con 1, o con 1, 2 y 3. Quédate con lo que supere 2.5."
  D: "Revisa los pesos. Cada primer resultado tiene probabilidad un cuarto, y volver a lanzar vale 2.5."
  E: "Eso requeriría que el segundo lanzamiento valiera más de 2.5. Vale exactamente 2.5."
verify: "toFraction(Math.max(...range(0, 4).map((t) => sum(range(1, 4).map((x) => (x > t ? x : 2.5))) / 4)))"
---

Lanzas un dado justo de 4 caras numeradas del 1 al 4. Puedes volver a lanzarlo una vez, y si lo haces, debes quedarte con el segundo resultado. Ganas el número con el que te quedas. Con el mejor plan, ¿cuál es tu premio esperado?

## Hint

Volver a lanzar vale el promedio de un lanzamiento. ¿Qué primeros resultados lo superan?

## Hint 2

Un lanzamiento promedia 2.5, así que quédate con 3 o 4 y vuelve a lanzar con 1 o 2.

## Solution

**Paso 1.** Volver a lanzar vale $\frac{1 + 2 + 3 + 4}{4} = \frac{5}{2}$. Quédate con un primer resultado de 3 o 4.

**Paso 2.** El premio esperado es

$$\frac{3 + 4}{4} + \frac{2}{4} \times \frac{5}{2} = \frac{7}{4} + \frac{5}{4} = 3$$

**Respuesta: (C) 3**
