---
order: 31
difficulty: hard
from: trigonometry/02-identities
choices: ["$\\frac{1}{4}$","$\\frac{1}{2}$","$\\frac{3}{4}$","$\\frac{\\sqrt{3}}{2}$"]
answer: C
mistakes:
  A: "Ese es el cuadrado de 1/2. Usa 1 − sin 2x = 1/4."
  B: "Primero eleva ambos lados al cuadrado, y usa sin² x + cos² x = 1."
  D: "Al elevar al cuadrado sale 1 − 2 sin x cos x = 1/4, así que la respuesta es una fracción sin raíces."
verify: "((t) => { const hits = [[\"1/4\", 1 / 4], [\"1/2\", 1 / 2], [\"3/4\", 3 / 4], [\"\\\\frac{\\\\sqrt{3}}{2}\", Math.sqrt(3) / 2]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(((x) => Math.sin(2 * x))(Math.asin(1 / (2 * Math.SQRT2)) + Math.PI / 4))"
---

Si $\sin x - \cos x = \frac{1}{2}$, ¿cuánto es $\sin 2x$?

## Hint

Eleva ambos lados al cuadrado.

## Hint 2

$\sin^2 x - 2\sin x\cos x + \cos^2 x = \frac{1}{4}$.

## Solution

Al elevar al cuadrado: $1 - 2\sin x\cos x = \frac{1}{4}$, así que $\sin 2x = 2\sin x\cos x = \frac{3}{4}$.

**Respuesta: (C) $\frac{3}{4}$**
