---
order: 29
difficulty: medium
lesson: 03-roots-of-unity
choices: ["1","2","3","4","12"]
answer: D
mistakes:
  A: "La raíz 1 funciona, pero también otras."
  B: "Tanto $1$ como $-1$ funcionan, pero también $i$ y $-i$."
  C: "Eso es 12 ÷ 4. Cuenta las raíces cuya cuarta potencia es 1."
  E: "No todas las raíces doceavas tienen cuarta potencia igual a 1."
verify: "range(0, 11).filter((k) => (4 * k) % 12 === 0).length"
---

¿Cuántas de las soluciones de $z^{12} = 1$ también son soluciones de $z^4 = 1$?

## Hint

Las raíces doceavas de la unidad están en los ángulos $30° \times k$.

## Hint 2

Una raíz doceava cumple $z^4 = 1$ cuando $4 \times 30° \times k$ es múltiplo de $360°$.

## Solution

**Paso 1.** Las raíces doceavas tienen ángulos $30k°$ para $k = 0, 1, \dots, 11$.

**Paso 2.** $z^4 = 1$ necesita que $120k$ sea múltiplo de 360, así que $k = 0, 3, 6, 9$.

**Paso 3.** Son 4 raíces: $1, i, -1, -i$. Cada raíz cuarta de la unidad también es raíz doceava.

**Respuesta: (D) 4**
