---
order: 20
difficulty: hard
lesson: 02-vieta-any-degree
choices: ["1","10","13","19","25"]
answer: D
mistakes:
  A: "Revisa el signo del producto de las raíces. En este cúbico es −3."
  B: "Eso es (suma) × (por parejas). Resta tres veces el producto de las raíces."
  C: "Restaste el producto una vez. La identidad lo resta tres veces."
  E: "Eso resta 3 × (−5). El producto de las raíces es −3."
verify: "Math.round(((f) => { const roots = []; for (let x = -10; x < 10; x += 0.01) { if (f(x) * f(x + 0.01) < 0) { let lo = x, hi = x + 0.01; for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (f(lo) * f(mid) <= 0) hi = mid; else lo = mid; } roots.push(lo); } } const [a, b, c] = roots; return a * a * (b + c) + b * b * (c + a) + c * c * (a + b); })((x) => x ** 3 - 5 * x ** 2 + 2 * x + 3))"
---

Sean $r$, $s$ y $t$ las raíces de $x^3 - 5x^2 + 2x + 3$. ¿Cuánto es $r^2(s + t) + s^2(t + r) + t^2(r + s)$?

## Hint

Multiplica $(r + s + t)(rs + st + tr)$ y fíjate qué términos aparecen.

## Hint 2

$(r + s + t)(rs + st + tr)$ da cada término como $r^2 s$ una vez, más $3rst$.

## Solution

**Paso 1.** Desarrollando, $(r + s + t)(rs + st + tr) = [r^2(s + t) + s^2(t + r) + t^2(r + s)] + 3rst$.

**Paso 2.** Por Vieta, la suma es 5, la suma por parejas es 2 y el producto es $-3$.

**Paso 3.** Así que lo buscado es $5 \times 2 - 3 \times (-3) = 10 + 9 = 19$.

**Respuesta: (D) 19**
