---
order: 25
difficulty: medium
lesson: 03-roots-of-unity
choices: ["$\\sqrt{3}$","$2\\sqrt{3}$","$3\\sqrt{3}$","$4\\sqrt{3}$","$6\\sqrt{3}$"]
answer: C
mistakes:
  A: "Esa es el área de un triángulo equilátero de lado 2. Aquí el lado mide 2√3."
  B: "Revisa la altura: la base de −1 − √3i a −1 + √3i mide 2√3, y la altura hasta la esquina 2 mide 3."
  D: "Eso usa un lado de 4. El lado mide $2\\sqrt{3}$."
  E: "Ese es el hexágono de z⁶ = 64. Aquí solo hay tres esquinas."
verify: "((t) => { const hits = [[\"\\\\sqrt{3}\", Math.sqrt(3)], [\"2\\\\sqrt{3}\", 2 * Math.sqrt(3)], [\"3\\\\sqrt{3}\", 3 * Math.sqrt(3)], [\"4\\\\sqrt{3}\", 4 * Math.sqrt(3)], [\"6\\\\sqrt{3}\", 6 * Math.sqrt(3)]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(((pts) => Math.abs(sum(pts.map((p, i) => p[0] * pts[(i + 1) % 3][1] - pts[(i + 1) % 3][0] * p[1]))) / 2)(roots([1, 0, 0, -8])))"
---

Las tres soluciones de $z^3 = 8$ son las esquinas de un triángulo en el plano complejo. ¿Cuál es su área?

## Hint

Las soluciones son 2 veces las raíces cúbicas de 1, en un círculo de radio 2.

## Hint 2

Las esquinas son $2$ y $-1 \pm \sqrt{3}i$, que forman un triángulo equilátero de lado $2\sqrt{3}$.

## Solution

**Paso 1.** Las esquinas son $2$, $-1 + \sqrt{3}i$ y $-1 - \sqrt{3}i$. La distancia entre las dos últimas es $2\sqrt{3}$, así que el triángulo es equilátero de lado $2\sqrt{3}$.

**Paso 2.** Área $= \frac{\sqrt{3}}{4} \times (2\sqrt{3})^2 = \frac{\sqrt{3}}{4} \times 12 = 3\sqrt{3}$.

**Respuesta: (C) $3\sqrt{3}$**
