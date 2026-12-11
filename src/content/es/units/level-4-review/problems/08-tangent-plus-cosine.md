---
order: 8
difficulty: easy
from: trigonometry/01-unit-circle
choices: ["-2","-1","0","1","2"]
answer: C
mistakes:
  A: "Revisa $\\tan 225^\\circ$. En el tercer cuadrante, seno y coseno son negativos, así que su cociente es positivo."
  B: "Eso es solo $\\cos 180^\\circ$. Suma $\\tan 225^\\circ$, que es 1."
  D: "Eso es solo $\\tan 225^\\circ$. Suma $\\cos 180^\\circ$, que es $-1$."
  E: "Revisa $\\cos 180^\\circ$. El punto en $180^\\circ$ es $(-1, 0)$."
verify: "Math.round(Math.tan((225 * Math.PI) / 180) + Math.cos(Math.PI))"
---

¿Cuánto es $\tan 225^\circ + \cos 180^\circ$?

## Hint

Encuentra cada punto en el círculo unitario. ¿En qué cuadrante está $225^\circ$?

## Hint 2

$225^\circ$ está $45^\circ$ después de $180^\circ$, así que su punto es $\left(-\frac{\sqrt{2}}{2}, -\frac{\sqrt{2}}{2}\right)$.

## Solution

**Paso 1.** En $225^\circ$, el seno y el coseno valen $-\frac{\sqrt{2}}{2}$, así que la tangente es 1.

**Paso 2.** En $180^\circ$ el punto es $(-1, 0)$, así que $\cos 180^\circ$ es $-1$.

**Paso 3.** La suma es $1 + (-1) = 0$.

**Respuesta: (C) 0**
