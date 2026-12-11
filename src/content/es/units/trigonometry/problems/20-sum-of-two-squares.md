---
order: 20
difficulty: easy
lesson: 02-identities
choices: ["$0$","$1$","$4$","$2\\sin 2x$","$2$"]
answer: E
mistakes:
  A: "Los dos términos cruzados se cancelan, pero los cuadrados no."
  B: "Cada cuadrado contiene $\\sin^2 x + \\cos^2 x = 1$, y hay dos cuadrados."
  C: "Revisa el desarrollo. Los términos del medio se cancelan y quedan dos copias de sin² x + cos² x."
  D: "Los términos del medio tienen signos opuestos, así que se cancelan."
verify: "Math.round(((x) => (Math.sin(x) + Math.cos(x)) ** 2 + (Math.sin(x) - Math.cos(x)) ** 2)(0.7))"
---

Para cualquier ángulo $x$, ¿a cuál de estas expresiones es igual $(\sin x + \cos x)^2 + (\sin x - \cos x)^2$?

## Hint

Desarrolla los dos cuadrados.

## Hint 2

Los términos del medio son $+2\sin x\cos x$ y $-2\sin x\cos x$.

## Solution

**Paso 1.** Desarrollando: $(\sin^2 x + 2\sin x\cos x + \cos^2 x) + (\sin^2 x - 2\sin x\cos x + \cos^2 x)$.

**Paso 2.** Los términos del medio se cancelan y queda $2(\sin^2 x + \cos^2 x) = 2$.

**Respuesta: (E) $2$**
