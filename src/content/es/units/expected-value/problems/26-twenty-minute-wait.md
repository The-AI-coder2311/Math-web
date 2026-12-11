---
order: 26
difficulty: medium
lesson: 03-geometric-probability
choices: ["$\\frac{1}{9}$","$\\frac{2}{9}$","$\\frac{1}{3}$","$\\frac{4}{9}$","$\\frac{5}{9}$"]
answer: E
mistakes:
  A: "Esa es el área de un triangulito. Los triángulos de desencuentro tienen catetos 2/3."
  B: "Revisa el tamaño de los triángulos de desencuentro. Sus catetos miden 2/3, no 1/3."
  C: "Ese es el tiempo de espera como fracción de la hora, no la probabilidad de encontrarse."
  D: "Esa es la probabilidad de que no se encuentren."
verify: "toFraction(sum(range(0, 2999).map((i) => { const x = (i + 0.5) / 3000; return Math.min(1, x + 1 / 3) - Math.max(0, x - 1 / 3); })) / 3000)"
---

Dos amigos llegan a un parque a una hora al azar entre la 1:00 y las 2:00. Cada uno espera 20 minutos al otro y luego se va. ¿Cuál es la probabilidad de que se encuentren?

## Hint

Mide el tiempo en horas después de la 1:00. Se encuentran cuando sus llegadas difieren en menos de $\frac{1}{3}$.

## Hint 2

La región de desencuentro son dos triángulos en las esquinas, cada uno con catetos $\frac{2}{3}$.

## Solution

**Paso 1.** Cada triángulo de desencuentro tiene área $\frac{1}{2} \times \frac{2}{3} \times \frac{2}{3} = \frac{2}{9}$.

**Paso 2.** La probabilidad de encontrarse es $1 - \frac{2}{9} - \frac{2}{9} = \frac{5}{9}$, que coincide con $1 - (1 - w)^2$ con $w = \frac{1}{3}$.

**Respuesta: (E) $\frac{5}{9}$**
