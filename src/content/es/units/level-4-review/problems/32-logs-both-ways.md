---
order: 32
difficulty: hard
from: logarithms/03-log-equations
choices: ["9","12","18","28","30"]
answer: B
mistakes:
  A: "Ese es solo $y$. Suma $x = 3$."
  C: "Eso es $9 + 9$. De $x^3 = 27$, $x$ es 3."
  D: "Eso es $1 + 27$. Un logaritmo no puede tener base 1."
  E: "Eso es $3 + 27$, de $y = x^3$. La ecuación da $\\log_x y = 2$, así que $y = x^2$."
verify: "range(2, 27).filter((x) => 27 % x === 0).map((x) => [x, 27 / x]).filter(([x, y]) => Math.abs(Math.log(y) / Math.log(x) + Math.log(x) / Math.log(y) - 2.5) < 1e-9).map(([x, y]) => x + y)[0]"
---

Los números positivos $x$ y $y$, ninguno igual a 1, cumplen $\log_x y + \log_y x = \frac{5}{2}$ y $xy = 27$. ¿Cuánto es $x + y$?

## Hint

Los dos logaritmos son recíprocos entre sí. Llama $L$ a uno de ellos.

## Hint 2

$L + \frac{1}{L} = \frac{5}{2}$ da $L = 2$ o $L = \frac{1}{2}$.

## Solution

**Paso 1.** Sea $L = \log_x y$. Entonces $\log_y x = \frac{1}{L}$, así que $L + \frac{1}{L} = \frac{5}{2}$.

**Paso 2.** Multiplicando por $2L$: $2L^2 - 5L + 2 = 0$, así que $(2L - 1)(L - 2) = 0$ y $L$ es 2 o $\frac{1}{2}$.

**Paso 3.** Si $L = 2$, entonces $y = x^2$, así que $x^3 = 27$. Eso da $x = 3$ y $y = 9$. Si $L = \frac{1}{2}$, los dos números se intercambian: $x = 9$ y $y = 3$.

**Paso 4.** En los dos casos, $x + y = 12$.

**Respuesta: (B) 12**
