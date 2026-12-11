---
order: 30
difficulty: medium
lesson: 03-law-of-sines-cosines
choices: ["$\\frac{1}{8}$","$\\frac{1}{4}$","$\\frac{3}{8}$","$\\frac{9}{16}$","$\\frac{3}{4}$"]
answer: A
mistakes:
  B: "Revisa el numerador: 16 + 25 − 36 = 5."
  C: "Revisa el denominador: 2 × 4 × 5 = 40."
  D: "Ese es el coseno del ángulo frente a 5."
  E: "Ese es el coseno del ángulo más pequeño, frente a 4."
verify: "toFraction(Math.cos(((f) => { let lo = 0, hi = Math.PI; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) < 6) lo = m; else hi = m; } return lo; })((t) => Math.hypot(4 - 5 * Math.cos(t), 5 * Math.sin(t)))))"
---

Un triángulo tiene lados 4, 5 y 6. ¿Cuál es el coseno de su ángulo más grande?

## Hint

El ángulo más grande está frente a 6.

## Hint 2

$\cos C = \frac{4^2 + 5^2 - 6^2}{2 \times 4 \times 5}$.

## Solution

**Paso 1.** $\cos C = \frac{16 + 25 - 36}{40} = \frac{5}{40} = \frac{1}{8}$.

El coseno es positivo, así que incluso el ángulo más grande es agudo.

**Respuesta: (A) $\frac{1}{8}$**
