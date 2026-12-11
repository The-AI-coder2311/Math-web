---
order: 8
difficulty: easy
lesson: 01-imaginary-unit
choices: ["-21","4","21","25","29"]
answer: E
mistakes:
  A: "Eso usa $i^2 = +1$. El producto de conjugados es $a^2 + b^2$."
  B: "Esa es la parte real al cuadrado. Suma también la parte imaginaria al cuadrado."
  C: "Eso le resta 25 a 4 y quita el signo. El producto de conjugados suma los cuadrados."
  D: "Esa es la parte imaginaria al cuadrado. Suma también la parte real al cuadrado."
verify: "cprod([[2, -5], [2, 5]])[0]"
---

Si $z = 2 - 5i$, ¿cuánto es $z$ por su conjugado?

## Hint

El conjugado de $2 - 5i$ es $2 + 5i$.

## Hint 2

$(a + bi)(a - bi) = a^2 + b^2$.

## Solution

**Paso 1.** $(2 - 5i)(2 + 5i) = 4 - 25i^2$.

**Paso 2.** Eso es $4 + 25 = 29$.

**Respuesta: (E) 29**
