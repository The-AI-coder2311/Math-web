---
order: 23
difficulty: easy
lesson: 03-law-of-sines-cosines
choices: ["30","45","60","90","120"]
answer: C
mistakes:
  A: "Eso necesitaría un coseno de $\\frac{\\sqrt{3}}{2}$. Calcula el coseno con la Ley de los Cosenos."
  B: "Calcula el coseno: (25 + 64 − 49) ÷ 80 = 1/2."
  D: "$5^2 + 8^2 = 89$, no $7^2 = 49$, así que el ángulo no es recto."
  E: "El coseno sale positivo, así que el ángulo es agudo."
verify: "Math.round(Math.acos((25 + 64 - 49) / 80) * 180 / Math.PI)"
---

Un triángulo tiene lados 5, 7 y 8. ¿Cuánto mide, en grados, el ángulo frente al lado de longitud 7?

## Hint

Despeja el coseno de la Ley de los Cosenos: $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$.

## Hint 2

Aquí $c = 7$, y $a$ y $b$ son 5 y 8.

## Solution

**Paso 1.** $\cos C = \frac{25 + 64 - 49}{2 \times 5 \times 8} = \frac{40}{80} = \frac{1}{2}$.

**Paso 2.** Así que el ángulo mide $60°$.

**Respuesta: (C) 60**
