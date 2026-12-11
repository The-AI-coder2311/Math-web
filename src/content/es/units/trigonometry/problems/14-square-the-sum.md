---
order: 14
difficulty: medium
lesson: 02-identities
choices: ["$-\\frac{8}{9}$","$-\\frac{4}{9}$","$-\\frac{1}{3}$","$\\frac{1}{9}$","$\\frac{4}{9}$"]
answer: B
mistakes:
  A: "Eso es 2 sin x cos x. Divide entre 2."
  C: "Primero eleva ambos lados al cuadrado: (1/3)² = 1/9."
  D: "Ese es el cuadrado de 1/3. Resta el 1 de sin² x + cos² x."
  E: "Revisa el signo: 1 + 2 sin x cos x = 1/9, así que el producto es negativo."
verify: "((t) => { const hits = [[\"-8/9\", -8 / 9], [\"-4/9\", -4 / 9], [\"-1/3\", -1 / 3], [\"1/9\", 1 / 9], [\"4/9\", 4 / 9]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(((x) => Math.sin(x) * Math.cos(x))(Math.asin(1 / (3 * Math.SQRT2)) - Math.PI / 4))"
---

Si $\sin x + \cos x = \frac{1}{3}$, ¿cuánto es $\sin x\cos x$?

## Hint

Eleva ambos lados al cuadrado.

## Hint 2

$\sin^2 x + 2\sin x\cos x + \cos^2 x = \frac{1}{9}$, y $\sin^2 x + \cos^2 x = 1$.

## Solution

**Paso 1.** Al elevar al cuadrado: $1 + 2\sin x\cos x = \frac{1}{9}$.

**Paso 2.** Así que $2\sin x\cos x = -\frac{8}{9}$, y $\sin x\cos x = -\frac{4}{9}$.

**Respuesta: (B) $-\frac{4}{9}$**
