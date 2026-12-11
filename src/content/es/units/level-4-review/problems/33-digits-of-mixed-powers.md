---
order: 33
difficulty: hard
from: logarithms/01-what-is-a-log
choices: ["25","26","27","30","55"]
answer: C
mistakes:
  A: "Eso cuenta solo los ceros. El 32 de adelante agrega dos cifras."
  B: "El factor que sobra es 2⁵ = 32, que tiene dos cifras, no una."
  D: "Junta primero los doses con los cincos: solo 25 parejas forman dieces."
  E: "Sumar los exponentes no cuenta cifras. Junta cada 2 con un 5."
verify: "String(2n ** 30n * 5n ** 25n).length"
---

¿Cuántas cifras tiene $2^{30} \times 5^{25}$?

## Hint

Junta 25 de los doses con los cincos para formar $10^{25}$.

## Hint 2

$2^{30} \times 5^{25} = 2^5 \times 10^{25}$.

## Solution

$2^{30} \times 5^{25} = 2^5 \times 10^{25} = 32 \times 10^{25}$. Es 32 seguido de 25 ceros, que tiene 27 cifras.

**Respuesta: (C) 27**
