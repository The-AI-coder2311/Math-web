---
order: 25
difficulty: medium
lesson: 03-law-of-sines-cosines
choices: ["$2\\sqrt{19}$","$2\\sqrt{34}$","$12$","$14$","$16$"]
answer: D
mistakes:
  A: "Eso usa cos 120° = +1/2. Es −1/2, así que el término suma."
  B: "Eso ignora el ángulo. El término −2ab cos C suma 60 aquí."
  C: "Revisa la aritmética: 36 + 100 + 60 = 196."
  E: "Eso es 6 + 10. El tercer lado debe ser más corto que los otros dos juntos."
verify: "((t) => { const hits = [[\"2\\\\sqrt{19}\", 2 * Math.sqrt(19)], [\"2\\\\sqrt{34}\", 2 * Math.sqrt(34)], [\"12\", 12], [\"14\", 14], [\"16\", 16]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.hypot(10 * Math.cos(120 * Math.PI / 180) - 6, 10 * Math.sin(120 * Math.PI / 180)))"
---

Un triángulo tiene lados 6 y 10 con un ángulo de $120°$ entre ellos. ¿Cuánto mide el tercer lado?

## Hint

Usa $c^2 = a^2 + b^2 - 2ab\cos C$ con $\cos 120° = -\frac{1}{2}$.

## Hint 2

$-2 \times 6 \times 10 \times \left(-\frac{1}{2}\right) = +60$.

## Solution

**Paso 1.** $c^2 = 36 + 100 + 60 = 196$.

**Paso 2.** Así que $c = 14$.

**Respuesta: (D) $14$**
