---
order: 21
difficulty: medium
from: trigonometry/03-law-of-sines-cosines
choices: ["$4$","$\\sqrt{19}$","$\\sqrt{34}$","$7$"]
answer: B
mistakes:
  A: "Revisa la aritmética: 9 + 25 − 15 = 19, no 16."
  C: "Eso ignora el ángulo. Resta 2 × 3 × 5 × 1/2 = 15."
  D: "Eso suma el 15. Con un ángulo de 60°, el coseno es positivo, así que se resta."
verify: "((t) => { const hits = [[\"4\", 4], [\"\\\\sqrt{19}\", Math.sqrt(19)], [\"\\\\sqrt{34}\", Math.sqrt(34)], [\"7\", 7]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.hypot(5 * Math.cos(Math.PI / 3) - 3, 5 * Math.sin(Math.PI / 3)))"
---

Un triángulo tiene lados 3 y 5 con un ángulo de $60°$ entre ellos. ¿Cuánto mide el tercer lado?

## Hint

Usa $c^2 = a^2 + b^2 - 2ab\cos C$.

## Hint 2

$\cos 60° = \frac{1}{2}$.

## Solution

$c^2 = 9 + 25 - 2 \times 3 \times 5 \times \frac{1}{2} = 34 - 15 = 19$, así que $c = \sqrt{19}$.

**Respuesta: (B) $\sqrt{19}$**
