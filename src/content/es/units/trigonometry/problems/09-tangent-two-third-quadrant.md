---
order: 9
difficulty: hard
lesson: 01-unit-circle
choices: ["$-\\frac{3\\sqrt{5}}{5}$","$-\\frac{\\sqrt{5}}{5}$","$\\frac{\\sqrt{5}}{5}$","$\\frac{3\\sqrt{5}}{5}$","$3$"]
answer: A
mistakes:
  B: "Eso es sin θ − cos θ. La pregunta pide la suma."
  C: "Revisa los signos. Seno y coseno son negativos en el tercer cuadrante."
  D: "Esa es la respuesta para el primer cuadrante. En el tercero, los dos valores son negativos."
  E: "Eso es tan θ + 1. Primero encuentra seno y coseno por separado."
verify: "((t) => { const hits = [[\"-\\\\frac{3\\\\sqrt{5}}{5}\", -3 * Math.sqrt(5) / 5], [\"-\\\\frac{\\\\sqrt{5}}{5}\", -Math.sqrt(5) / 5], [\"\\\\frac{\\\\sqrt{5}}{5}\", Math.sqrt(5) / 5], [\"\\\\frac{3\\\\sqrt{5}}{5}\", 3 * Math.sqrt(5) / 5], [\"3\", 3]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(((t) => Math.sin(t) + Math.cos(t))(Math.PI + Math.atan(2)))"
---

Un ángulo $\theta$ está en el tercer cuadrante, y $\tan\theta = 2$. ¿Cuánto es $\sin\theta + \cos\theta$?

## Hint

Dibuja un triángulo rectángulo con catetos 1 y 2 para el ángulo de referencia. Su hipotenusa es $\sqrt{5}$.

## Hint 2

En el tercer cuadrante, $\sin\theta = -\frac{2}{\sqrt{5}}$ y $\cos\theta = -\frac{1}{\sqrt{5}}$.

## Solution

**Paso 1.** El triángulo de referencia tiene catetos 1 y 2, así que su hipotenusa es $\sqrt{5}$.

**Paso 2.** En el tercer cuadrante, $\sin\theta = -\frac{2}{\sqrt{5}}$ y $\cos\theta = -\frac{1}{\sqrt{5}}$.

**Paso 3.** La suma es $-\frac{3}{\sqrt{5}} = -\frac{3\sqrt{5}}{5}$.

**Respuesta: (A) $-\frac{3\sqrt{5}}{5}$**
