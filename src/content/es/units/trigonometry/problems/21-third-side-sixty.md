---
order: 21
difficulty: easy
lesson: 03-law-of-sines-cosines
choices: ["$\\sqrt{21}$","$\\sqrt{41}$","$7$","$\\sqrt{61}$","$9$"]
answer: A
mistakes:
  B: "Eso ignora el ángulo, como si fuera de 90°. Resta 2ab cos C."
  C: "Esa es la respuesta para los lados 5 y 8. Aquí los lados son 4 y 5."
  D: "Eso suma 2ab cos C. Con un ángulo agudo, se resta."
  E: "Eso es 4 + 5. El tercer lado debe ser más corto."
verify: "((t) => { const hits = [[\"\\\\sqrt{21}\", Math.sqrt(21)], [\"\\\\sqrt{41}\", Math.sqrt(41)], [\"7\", 7], [\"\\\\sqrt{61}\", Math.sqrt(61)], [\"9\", 9]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.hypot(5 * Math.cos(60 * Math.PI / 180) - 4, 5 * Math.sin(60 * Math.PI / 180)))"
---

Un triángulo tiene lados 4 y 5 con un ángulo de $60°$ entre ellos. ¿Cuánto mide el tercer lado?

## Hint

Usa $c^2 = a^2 + b^2 - 2ab\cos C$.

## Hint 2

$\cos 60° = \frac{1}{2}$.

## Solution

**Paso 1.** $c^2 = 16 + 25 - 2 \times 4 \times 5 \times \frac{1}{2} = 41 - 20 = 21$.

**Paso 2.** Así que $c = \sqrt{21}$.

**Respuesta: (A) $\sqrt{21}$**
