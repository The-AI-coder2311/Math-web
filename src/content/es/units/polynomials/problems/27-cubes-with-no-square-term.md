---
order: 27
difficulty: hard
lesson: 03-building-new-polynomials
choices: ["-15","-5","0","5","15"]
answer: A
mistakes:
  B: "Cada raíz aporta −5, y hay tres raíces."
  C: "Las raíces suman 0, pero sus cubos no. Usa r³ = 2r − 5."
  D: "Revisa el signo: r³ = 2r − 5, así que cada cubo aporta −5."
  E: "Revisa el signo de la constante. Pasar +5 al otro lado da −5."
verify: "(() => { const M = [[0, 0, -5], [1, 0, 2], [0, 1, 0]]; const mul = (A, B) => A.map((row) => B[0].map((_, j) => sum(row.map((x, k) => x * B[k][j])))); const C = mul(mul(M, M), M); return C[0][0] + C[1][1] + C[2][2]; })()"
---

Sean $r$, $s$ y $t$ las raíces de $x^3 - 2x + 5$. ¿Cuánto es $r^3 + s^3 + t^3$?

## Hint

Cada raíz cumple la ecuación, así que $r^3 = 2r - 5$.

## Hint 2

Suma la ecuación para las tres raíces y usa $r + s + t = 0$.

## Solution

**Paso 1.** Cada raíz cumple $r^3 = 2r - 5$. Sumando las tres ecuaciones:

$$r^3 + s^3 + t^3 = 2(r + s + t) - 15$$

**Paso 2.** No hay término $x^2$, así que $r + s + t = 0$, y la suma es $-15$.

**Respuesta: (A) -15**
