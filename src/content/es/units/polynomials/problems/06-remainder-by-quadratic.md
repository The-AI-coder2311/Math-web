---
order: 6
difficulty: medium
lesson: 01-remainder-and-factor
choices: ["$3x + 1$","$3x - 1$","$x + 3$","$x - 3$","$4x - 2$"]
answer: A
mistakes:
  B: "Revisa la constante: en x = 1 el residuo debe ser 4, y 3 − 1 = 2."
  C: "Tal vez intercambiaste a y b. En x = −1, esto da 2 en lugar de −2."
  D: "En x = 1, esto da −2. Ahí el residuo debe ser 4."
  E: "En x = −1, esto da −6. Debe dar −2."
verify: "(() => { const b = (4 + -2) / 2, a = (4 - -2) / 2; return a + \"x + \" + b; })()"
---

Un polinomio $P(x)$ cumple $P(1) = 4$ y $P(-1) = -2$. ¿Cuál es el residuo al dividir $P(x)$ entre $x^2 - 1$?

## Hint

Dividir entre un cuadrático deja un residuo de la forma $ax + b$.

## Hint 2

Sustituye $x = 1$ y $x = -1$: $a + b = 4$ y $-a + b = -2$.

## Solution

**Paso 1.** Escribe $P(x) = (x^2 - 1)Q(x) + ax + b$. Las raíces de $x^2 - 1$ son 1 y $-1$.

**Paso 2.** En $x = 1$: $a + b = 4$. En $x = -1$: $-a + b = -2$.

**Paso 3.** Sumando, $2b = 2$, así que $b = 1$, y luego $a = 3$. El residuo es $3x + 1$.

**Respuesta: (A) $3x + 1$**
