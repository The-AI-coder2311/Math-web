---
order: 2
difficulty: easy
lesson: 01-expected-value-tools
choices: ["0","$\\frac{1}{2}$","1","$\\frac{3}{2}$","2"]
answer: A
mistakes:
  B: "Revisa el premio esperado. Suma los premios pares, 2 + 4 + 6, y divide entre los 6 resultados."
  C: "Tal vez dividiste entre 4 en lugar de 6. Los seis resultados cuentan, incluidos los que no pagan."
  D: "Tal vez promediaste solo los premios pares. Los impares no pagan, pero cuentan."
  E: "Ese es el premio esperado. La pregunta pide la ganancia esperada, así que resta el costo de $2."
verify: "sum(range(1, 6).map((n) => (n % 2 === 0 ? n : 0))) / 6 - 2"
---

Jugar cuesta \$2. Lanzas un dado justo. Si sale par, ganas esa cantidad de dólares. Si sale impar, no ganas nada. ¿Cuál es tu ganancia esperada por juego, en dólares?

## Hint

Primero calcula el premio esperado. Luego resta el costo.

## Hint 2

El premio es 2, 4 o 6 dólares, cada uno con probabilidad $\frac{1}{6}$, y 0 en los demás casos.

## Solution

**Paso 1.** Premio esperado:

$$\frac{2 + 4 + 6}{6} = \frac{12}{6} = 2$$

**Paso 2.** Ganancia esperada: $2 - 2 = 0$. El juego es justo.

**Respuesta: (A) 0**
