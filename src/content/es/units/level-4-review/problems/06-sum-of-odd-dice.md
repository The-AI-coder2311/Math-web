---
order: 6
difficulty: easy
from: expected-value/01-expected-value-tools
choices: ["3","6","9","12","14"]
answer: B
mistakes:
  A: "Ese es el promedio de las caras impares. Un dado sale impar solo la mitad de las veces, y los pares suman 0."
  C: "Eso es 1 + 3 + 5, las caras impares de un dado. Divide entre 6 para el promedio de un dado y luego usa los cuatro dados."
  D: "Eso le da a cada dado un promedio de 3. Los pares suman 0, así que cada dado suma 1.5 en promedio."
  E: "Esa es la suma esperada de los cuatro dados. Aquí los pares cuentan como 0."
verify: "sum(product([1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6]).map((roll) => sum(roll.filter((x) => x % 2 === 1)))) / 1296"
---

Se lanzan cuatro dados justos de seis caras. ¿Cuál es el valor esperado de la suma de los números que salen **impares**? (Un dado que sale par suma 0.)

## Hint

Usa la linealidad del valor esperado. Encuentra cuánto suma en promedio un dado y multiplica.

## Hint 2

Un dado suma 1, 3 o 5, cada uno con probabilidad $\frac{1}{6}$, y 0 en los demás casos.

## Solution

**Paso 1.** Un dado suma en promedio $\frac{1 + 3 + 5}{6} = \frac{9}{6} = \frac{3}{2}$.

**Paso 2.** Los valores esperados se suman aunque los dados sean independientes. Cuatro dados suman $4 \times \frac{3}{2} = 6$.

**Respuesta: (B) 6**
