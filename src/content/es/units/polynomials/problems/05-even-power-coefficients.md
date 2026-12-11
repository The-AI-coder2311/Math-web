---
order: 5
difficulty: medium
lesson: 01-remainder-and-factor
choices: ["61","121","122","243","244"]
answer: C
mistakes:
  A: "Esa es la mitad de 122. Revisa la fórmula: suma P(1) y P(−1), y divide entre 2 una vez."
  B: "Revisa P(−1). Es (−1 + 2)^5 = 1, así que la suma es 243 + 1."
  D: "Esa es la suma de todos los coeficientes, P(1)."
  E: "Eso es P(1) + P(−1). Divide entre 2."
verify: "sum(Array(5).fill([2, 1]).reduce((p, q) => Array.from({ length: p.length + q.length - 1 }, (_, i) => sum(q.map((c, j) => c * (p[i - j] ?? 0)))), [1]).filter((_, i) => i % 2 === 0))"
---

Al desarrollar $(x + 2)^5$, ¿cuánto suman los coeficientes de las potencias pares de $x$, incluido el término constante?

## Hint

Compara $P(1)$ y $P(-1)$. En $P(-1)$, las potencias impares cambian de signo.

## Hint 2

Los coeficientes de potencias pares suman $\frac{P(1) + P(-1)}{2}$.

## Solution

**Paso 1.** $P(1) = 3^5 = 243$ y $P(-1) = 1^5 = 1$.

**Paso 2.** Los coeficientes de potencias pares suman $\frac{243 + 1}{2} = 122$.

**Comprueba:** los términos de potencia par son $32$, $80x^2$ y $10x^4$, y $32 + 80 + 10 = 122$.

**Respuesta: (C) 122**
