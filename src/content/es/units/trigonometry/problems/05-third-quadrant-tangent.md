---
order: 5
difficulty: medium
lesson: 01-unit-circle
choices: ["$-\\frac{12}{5}$","$-\\frac{5}{12}$","$\\frac{5}{12}$","$\\frac{12}{5}$","$\\frac{13}{5}$"]
answer: D
mistakes:
  A: "En el tercer cuadrante, seno y coseno son negativos, así que su cociente es positivo."
  B: "Eso es $\\frac{\\cos\\theta}{\\sin\\theta}$ con un error de signo. La tangente es seno entre coseno."
  C: "Eso es $\\frac{\\cos\\theta}{\\sin\\theta}$. La tangente es seno entre coseno."
  E: "Eso usa la hipotenusa. La tangente es seno entre coseno, que es 12/5."
verify: "((t) => { const hits = [[\"-12/5\", -12 / 5], [\"-5/12\", -5 / 12], [\"5/12\", 5 / 12], [\"12/5\", 12 / 5], [\"13/5\", 13 / 5]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.tan(Math.PI + Math.acos(5 / 13)))"
---

Un ángulo $\theta$ está en el tercer cuadrante, y $\cos\theta = -\frac{5}{13}$. ¿Cuánto es $\tan\theta$?

## Hint

Usa $\sin^2\theta + \cos^2\theta = 1$ para encontrar $\sin\theta$, y elige su signo según el cuadrante.

## Hint 2

$\sin^2\theta = 1 - \frac{25}{169} = \frac{144}{169}$, y el seno es negativo en el tercer cuadrante.

## Solution

**Paso 1.** $\sin^2\theta = 1 - \frac{25}{169} = \frac{144}{169}$, así que $\sin\theta = -\frac{12}{13}$ en el tercer cuadrante.

**Paso 2.** $\tan\theta = \frac{-12/13}{-5/13} = \frac{12}{5}$.

**Respuesta: (D) $\frac{12}{5}$**
