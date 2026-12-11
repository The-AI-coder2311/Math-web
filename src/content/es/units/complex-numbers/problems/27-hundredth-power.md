---
order: 27
difficulty: hard
lesson: 03-roots-of-unity
choices: ["-2","-1","0","1","2"]
answer: B
mistakes:
  A: "Eso requeriría z¹⁰⁰ = −1. Primero reduce 100 módulo 6."
  C: "Revisa las potencias: z⁶ = 1, así que z¹⁰⁰ = z⁴, y z⁴ + z⁻⁴ no es 0."
  D: "Eso es $z + \\frac{1}{z}$. La pregunta es sobre la potencia 100."
  E: "Eso requeriría z¹⁰⁰ = 1, pero 100 no es múltiplo de 6."
verify: "Math.round(2 * cprod(Array(100).fill(roots([1, -1, 1])[0]))[0])"
---

Un número complejo $z$ cumple $z + \frac{1}{z} = 1$. ¿Cuánto es $z^{100} + \frac{1}{z^{100}}$?

## Hint

Multiplica por $z$: $z^2 - z + 1 = 0$. Multiplica eso por $z + 1$.

## Hint 2

$(z + 1)(z^2 - z + 1) = z^3 + 1 = 0$, así que $z^3 = -1$ y $z^6 = 1$.

## Solution

**Paso 1.** De $z^2 - z + 1 = 0$, multiplicar por $z + 1$ da $z^3 = -1$, así que $z^6 = 1$.

**Paso 2.** $100 = 6 \times 16 + 4$, así que $z^{100} = z^4 = z^3 \cdot z = -z$, y $\frac{1}{z^{100}} = -\frac{1}{z}$.

**Paso 3.** La suma es $-\left(z + \frac{1}{z}\right) = -1$.

**Respuesta: (B) -1**
