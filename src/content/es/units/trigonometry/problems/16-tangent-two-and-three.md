---
order: 16
difficulty: medium
lesson: 02-identities
choices: ["45","90","120","135","150"]
answer: D
mistakes:
  A: "Revisa el signo. La tangente de la suma es −1, no 1."
  B: "La tangente de 90° no existe, pero aquí la fórmula da −1."
  C: "$\\tan 120° = -\\sqrt{3}$, no −1."
  E: "$\\tan 150° = -\\frac{\\sqrt{3}}{3}$, no −1."
verify: "Math.round((Math.atan(2) + Math.atan(3)) * 180 / Math.PI)"
---

Los ángulos $A$ y $B$ son agudos, con $\tan A = 2$ y $\tan B = 3$. ¿Cuánto es $A + B$, en grados?

## Hint

$\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A\tan B}$.

## Hint 2

La fórmula da $\frac{5}{1 - 6} = -1$. ¿Qué ángulo entre $0°$ y $180°$ tiene tangente $-1$?

## Solution

**Paso 1.** $\tan(A + B) = \frac{2 + 3}{1 - 6} = -1$.

**Paso 2.** $A + B$ está entre $0°$ y $180°$, y el ángulo ahí con tangente $-1$ es $135°$.

**Respuesta: (D) 135**
