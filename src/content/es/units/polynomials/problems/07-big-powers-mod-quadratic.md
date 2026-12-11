---
order: 7
difficulty: medium
lesson: 01-remainder-and-factor
choices: ["$2$","$x$","$2x$","$x - 1$","$x + 1$"]
answer: E
mistakes:
  A: "Eso es P(1). El residuo también debe coincidir con P(−1) = 0."
  B: "Eso cuenta la potencia impar pero olvida la par."
  C: "Revisa P(−1): es −1 + 1 = 0, así que el residuo debe valer 0 en x = −1."
  D: "En x = 1, esto da 0. Ahí el residuo debe ser P(1) = 2."
verify: "(() => { const p = (x) => x ** 51 + x ** 20; const a = (p(1) - p(-1)) / 2, b = (p(1) + p(-1)) / 2; return (a === 1 ? \"\" : a) + \"x + \" + b; })()"
---

¿Cuál es el residuo al dividir $x^{51} + x^{20}$ entre $x^2 - 1$?

## Hint

El residuo es $ax + b$. Encuentra $P(1)$ y $P(-1)$.

## Hint 2

$P(1) = 2$ y $P(-1) = -1 + 1 = 0$.

## Solution

**Paso 1.** Escribe el residuo como $ax + b$. Entonces $a + b = P(1) = 2$ y $-a + b = P(-1) = 0$.

**Paso 2.** Así que $a = 1$ y $b = 1$. El residuo es $x + 1$.

**Respuesta: (E) $x + 1$**

## Another way

Como $x^2$ deja residuo 1, cada potencia par deja residuo 1 y cada potencia impar deja residuo $x$. Así que $x^{51} + x^{20}$ deja $x + 1$.
