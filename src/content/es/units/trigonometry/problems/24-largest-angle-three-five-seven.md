---
order: 24
difficulty: medium
lesson: 03-law-of-sines-cosines
choices: ["60","90","100","120","150"]
answer: D
mistakes:
  A: "Ese es el tamaño del coseno, pero el signo es negativo, así que el ángulo es obtuso."
  B: "$3^2 + 5^2 = 34$, que no es $7^2 = 49$, así que el ángulo no es recto."
  C: "Calcula el coseno exacto: (9 + 25 − 49) ÷ 30 = −1/2."
  E: "$\\cos 150° = -\\frac{\\sqrt{3}}{2}$. Aquí el coseno es $-\\frac{1}{2}$."
verify: "Math.round(Math.acos((9 + 25 - 49) / 30) * 180 / Math.PI)"
---

¿Cuánto mide, en grados, el ángulo más grande de un triángulo con lados 3, 5 y 7?

## Hint

El ángulo más grande está frente al lado más largo.

## Hint 2

$\cos C = \frac{9 + 25 - 49}{2 \times 3 \times 5}$.

## Solution

**Paso 1.** $\cos C = \frac{9 + 25 - 49}{30} = -\frac{15}{30} = -\frac{1}{2}$.

**Paso 2.** Así que el ángulo más grande mide $120°$.

**Respuesta: (D) 120**
