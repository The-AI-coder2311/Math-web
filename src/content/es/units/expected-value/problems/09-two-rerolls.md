---
order: 9
difficulty: hard
lesson: 01-expected-value-tools
choices: ["3","$\\frac{13}{4}$","$\\frac{7}{2}$","$\\frac{15}{4}$","4"]
answer: B
mistakes:
  A: "Ese es el valor con un solo lanzamiento extra. Un segundo también vale algo."
  C: "Revisa la regla para el primer lanzamiento. Debe superar 3, el valor de continuar, así que solo te quedas con un 4."
  D: "Tal vez te quedaste con un 3 en el primer lanzamiento. Continuar vale exactamente 3, así que quedarte con 3 no es mejor."
  E: "Ese es el mejor premio posible, no el promedio."
verify: "toFraction(((v) => sum(range(1, 4).map((x) => Math.max(x, v))) / 4)(sum(range(1, 4).map((x) => Math.max(x, 2.5))) / 4))"
---

Lanzas un dado justo de 4 caras numeradas del 1 al 4. Puedes volver a lanzarlo hasta dos veces, y ganas el número en el que te detengas. Con el mejor plan, ¿cuál es tu premio esperado?

## Hint

Trabaja hacia atrás. Con un lanzamiento extra disponible, ¿cuánto vale continuar?

## Hint 2

Con un lanzamiento extra disponible, el mejor plan vale 3. Así que en el primer lanzamiento quédate solo con lo que supere 3.

## Solution

**Paso 1.** Con un lanzamiento extra, quédate con 3 o 4 y repite si no. Ese plan vale $\frac{3 + 4}{4} + \frac{2}{4} \times \frac{5}{2} = 3$.

**Paso 2.** En el primer lanzamiento, quédate solo con un 4, porque continuar vale 3:

$$\frac{4}{4} + \frac{3}{4} \times 3 = 1 + \frac{9}{4} = \frac{13}{4}$$

**Respuesta: (B) $\frac{13}{4}$**
