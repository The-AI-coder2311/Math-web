---
order: 16
difficulty: hard
lesson: 02-vieta-any-degree
choices: ["8","15","22","27"]
answer: A
mistakes:
  B: "Eso es (suma) × (por parejas). Resta el producto de las raíces, 7."
  C: "Revisa el signo: el producto de las raíces es +7, así que se resta."
  D: "Eso es 3³. Primero escribe r + s como 3 − t."
verify: "Math.round(cprod(((z) => [[z[0][0] + z[1][0], z[0][1] + z[1][1]], [z[1][0] + z[2][0], z[1][1] + z[2][1]], [z[2][0] + z[0][0], z[2][1] + z[0][1]]])(roots([1, -3, 5, -7])))[0])"
---

Sean $r$, $s$ y $t$ las raíces de $x^3 - 3x^2 + 5x - 7$. ¿Cuánto es $(r + s)(s + t)(t + r)$?

## Hint

Como $r + s + t = 3$, puedes escribir $r + s = 3 - t$.

## Hint 2

Entonces el producto es $(3 - t)(3 - r)(3 - s) = P(3)$.

## Solution

**Paso 1.** Por Vieta, $r + s + t = 3$, así que $r + s = 3 - t$, y así con los demás.

**Paso 2.** El producto es $(3 - r)(3 - s)(3 - t)$, que es $P(3)$ para este polinomio mónico.

**Paso 3.** $P(3) = 27 - 27 + 15 - 7 = 8$.

**Respuesta: (A) 8**

## Another way

Desarrollando sale $(r + s + t)(rs + st + tr) - rst = 3 \times 5 - 7 = 8$.
