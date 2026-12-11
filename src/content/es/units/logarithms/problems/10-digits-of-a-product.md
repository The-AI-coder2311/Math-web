---
order: 10
difficulty: hard
lesson: 01-what-is-a-log
choices: ["48","49","50","73","98"]
answer: B
mistakes:
  A: "Cuenta otra vez: $4 \\times 10^{48}$ es un 4 seguido de 48 ceros."
  C: "Revisa el factor que sobra. Después de juntar 48 doses con 48 cincos, sobran dos 2, que forman 4, una sola cifra."
  D: "Junta las potencias antes de contar. 4²⁵ es 2⁵⁰."
  E: "Sumar los exponentes 50 y 48 no cuenta cifras. Junta cada 2 con un 5 para formar un 10."
verify: "String(4n ** 25n * 5n ** 48n).length"
---

¿Cuántas cifras tiene $4^{25} \times 5^{48}$?

## Hint

Escribe $4^{25}$ como potencia de 2 y luego junta los 2 con los 5 para formar 10.

## Hint 2

$4^{25} = 2^{50} = 2^2 \times 2^{48}$.

## Solution

**Paso 1.** $4^{25} = 2^{50}$, así que el número es $2^{50} \times 5^{48} = 2^2 \times (2 \times 5)^{48} = 4 \times 10^{48}$.

**Paso 2.** Es un 4 seguido de 48 ceros, así que tiene 49 cifras.

**Respuesta: (B) 49**
