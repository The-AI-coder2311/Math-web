---
order: 24
difficulty: medium
lesson: 03-roots-of-unity
choices: ["4","8","$8\\sqrt{2}$","16","32"]
answer: B
mistakes:
  A: "Las diagonales del cuadrado miden 4. El área es la mitad del producto de las diagonales."
  C: "Eso multiplica un lado por una diagonal. El lado mide $2\\sqrt{2}$, así que el área es $(2\\sqrt{2})^2 = 8$."
  D: "Esa es el área de un cuadrado de lado 4. Aquí las diagonales miden 4."
  E: "Eso es el doble del producto de las diagonales. Divide entre 2."
verify: "Math.round(((pts) => Math.abs(sum(pts.map((p, i) => p[0] * pts[(i + 1) % pts.length][1] - pts[(i + 1) % pts.length][0] * p[1]))) / 2)(roots([1, 0, 0, 0, -16]).sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]))))"
---

Las cuatro soluciones de $z^4 = 16$ son las esquinas de un cuadrado en el plano complejo. ¿Cuál es su área?

## Hint

Las soluciones son 2, $2i$, $-2$ y $-2i$.

## Hint 2

Las dos diagonales del cuadrado miden 4.

## Solution

**Paso 1.** Las esquinas son $2, 2i, -2, -2i$. Las diagonales van de $2$ a $-2$ y de $2i$ a $-2i$, cada una de longitud 4.

**Paso 2.** El área de un cuadrado es la mitad del producto de sus diagonales: $\frac{4 \times 4}{2} = 8$.

**Respuesta: (B) 8**
