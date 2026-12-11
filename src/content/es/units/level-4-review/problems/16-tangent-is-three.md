---
order: 16
difficulty: medium
from: trigonometry/02-identities
choices: ["-2","$\\frac{1}{2}$","1","$\\frac{3}{2}$","2"]
answer: E
mistakes:
  A: "Revisa el denominador: $3 - 1 = 2$, que es positivo."
  B: "Esa es la fracción al revés: $\\frac{3 - 1}{3 + 1}$."
  C: "No puedes cancelar $\\sin\\theta$ o $\\cos\\theta$ en una suma. Mejor divide cada término entre $\\cos\\theta$."
  D: "Eso pone solo $\\tan\\theta$ arriba. Dividir $\\sin\\theta + \\cos\\theta$ entre $\\cos\\theta$ da $\\tan\\theta + 1$."
verify: "((t) => Math.round((Math.sin(t) + Math.cos(t)) / (Math.sin(t) - Math.cos(t))))(Math.atan(3))"
---

Si $\tan\theta = 3$, ¿cuánto es $\dfrac{\sin\theta + \cos\theta}{\sin\theta - \cos\theta}$?

## Hint

No necesitas $\sin\theta$ ni $\cos\theta$ por separado. Convierte la fracción en una sobre $\tan\theta$.

## Hint 2

Divide el numerador y el denominador entre $\cos\theta$.

## Solution

Dividir el numerador y el denominador entre $\cos\theta$ da $\dfrac{\tan\theta + 1}{\tan\theta - 1} = \dfrac{3 + 1}{3 - 1} = 2$.

**Respuesta: (E) 2**
