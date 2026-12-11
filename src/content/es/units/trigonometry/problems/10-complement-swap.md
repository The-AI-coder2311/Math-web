---
order: 10
difficulty: medium
lesson: 01-unit-circle
choices: ["0.2","0.4","0.6","0.75","0.8"]
answer: E
mistakes:
  A: "Los senos y cosenos no se restan así. Usa sin² θ + cos² θ = 1."
  B: "Eso es 1 − 0.6. La identidad usa cuadrados: sin² θ = 1 − 0.36."
  C: "Eso es $\\cos\\theta$. La pregunta pide $\\sin\\theta$."
  D: "Eso es 0.6 ÷ 0.8, una tangente. Encuentra sin θ con la identidad."
verify: "Math.round(Math.sin(Math.acos(0.6)) * 10) / 10"
---

Un ángulo $\theta$ es agudo y $\sin(90° - \theta) = 0.6$. ¿Cuánto es $\sin\theta$?

## Hint

$\sin(90° - \theta) = \cos\theta$.

## Hint 2

Así que $\cos\theta = 0.6$. Usa $\sin^2\theta + \cos^2\theta = 1$.

## Solution

**Paso 1.** $\sin(90° - \theta) = \cos\theta$, así que $\cos\theta = 0.6$.

**Paso 2.** $\sin^2\theta = 1 - 0.36 = 0.64$, y $\theta$ es agudo, así que $\sin\theta = 0.8$.

**Respuesta: (E) 0.8**
