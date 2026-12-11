---
order: 11
difficulty: easy
lesson: 01-expected-value-tools
choices: ["5","10","15","20","25"]
answer: E
mistakes:
  A: "Ese es el valor esperado de un giro. Giras 5 veces."
  B: "Revisa el promedio de un giro: (2 + 4 + 9) ÷ 3."
  C: "Eso es 5 giros por 3, el número de partes. Multiplica por el giro promedio."
  D: "Revisa el promedio de un giro. Es 5, no 4."
verify: "sum(product(...Array(5).fill([2, 4, 9])).map(sum)) / 243"
---

Una ruleta tiene tres partes iguales marcadas 2, 4 y 9. La giras 5 veces y sumas los resultados. ¿Cuál es el total esperado?

## Hint

Primero calcula el valor esperado de un giro.

## Hint 2

Linealidad: el total esperado de 5 giros es 5 veces el valor esperado de un giro.

## Solution

**Paso 1.** Un giro promedia $\frac{2 + 4 + 9}{3} = 5$.

**Paso 2.** Cinco giros promedian $5 \times 5 = 25$.

**Respuesta: (E) 25**
