---
order: 28
difficulty: hard
lesson: 03-law-of-sines-cosines
choices: ["$7$","$\\sqrt{89}$","$\\sqrt{109}$","$\\sqrt{129}$","$13$"]
answer: D
mistakes:
  A: "Esa es la diagonal más corta, frente al ángulo de 60°."
  B: "Eso ignora el ángulo. La diagonal más larga está frente al ángulo de 120°."
  C: "Revisa el término del medio: 2 × 5 × 8 × 1/2 = 40, y suma."
  E: "Eso es 5 + 8. Una diagonal es más corta que los dos lados juntos."
verify: "((t) => { const hits = [[\"7\", 7], [\"\\\\sqrt{89}\", Math.sqrt(89)], [\"\\\\sqrt{109}\", Math.sqrt(109)], [\"\\\\sqrt{129}\", Math.sqrt(129)], [\"13\", 13]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.hypot(8 + 5 * Math.cos(60 * Math.PI / 180), 5 * Math.sin(60 * Math.PI / 180)))"
---

Un paralelogramo tiene lados 5 y 8 y un ángulo de $60°$. ¿Cuánto mide su diagonal más larga?

## Hint

Los ángulos vecinos de un paralelogramo suman $180°$, así que el otro ángulo mide $120°$.

## Hint 2

La diagonal más larga está frente al ángulo de $120°$ en un triángulo con lados 5 y 8.

## Solution

**Paso 1.** La diagonal más larga está frente al ángulo de $120°$: $d^2 = 25 + 64 - 2 \times 5 \times 8 \times \left(-\frac{1}{2}\right) = 89 + 40 = 129$.

**Paso 2.** Así que $d = \sqrt{129}$. (La más corta mide $\sqrt{89 - 40} = 7$.)

**Respuesta: (D) $\sqrt{129}$**
