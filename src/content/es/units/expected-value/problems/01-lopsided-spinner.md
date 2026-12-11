---
order: 1
difficulty: easy
lesson: 01-expected-value-tools
choices: ["3","$\\frac{7}{2}$","4","$\\frac{13}{3}$","$\\frac{9}{2}$"]
answer: B
mistakes:
  A: "Eso trata los tres números como igual de probables. El 1 ocupa la mitad de la ruleta."
  C: "Revisa los pesos. El 1 tiene probabilidad $\\frac{1}{2}$, no $\\frac{1}{4}$."
  D: "Eso es $\\frac{1 + 4 + 8}{3}$, el promedio simple. Pondera cada número por su probabilidad."
  E: "Revisa el peso del 8. Sale una cuarta parte de las veces."
verify: "fraction(sum([1, 1, 4, 8]), 4)"
---

Una ruleta cae en 1 con probabilidad $\frac{1}{2}$, en 4 con probabilidad $\frac{1}{4}$ y en 8 con probabilidad $\frac{1}{4}$. ¿Cuál es el valor esperado de un giro?

## Hint

Multiplica cada número por su probabilidad.

## Hint 2

Suma $\frac{1}{2} \times 1$, $\frac{1}{4} \times 4$ y $\frac{1}{4} \times 8$.

## Solution

**Paso 1.** Pondera cada resultado por su probabilidad:

$$\frac{1}{2} \times 1 + \frac{1}{4} \times 4 + \frac{1}{4} \times 8 = \frac{1}{2} + 1 + 2 = \frac{7}{2}$$

**Paso 2.** Comprueba: $\frac{7}{2}$ está entre el resultado más pequeño, 1, y el más grande, 8.

**Respuesta: (B) $\frac{7}{2}$**

## Another way

Piensa en la ruleta como 4 partes iguales con 1, 1, 4 y 8. Su promedio es $\frac{14}{4} = \frac{7}{2}$.
