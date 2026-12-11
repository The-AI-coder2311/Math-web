---
order: 28
difficulty: hard
lesson: 03-log-equations
choices: ["4","12","16","48","64"]
answer: E
mistakes:
  A: "Quita los logaritmos de afuera hacia adentro. El de más adentro debe valer 3, no 1."
  B: "Cada logaritmo se convierte en una potencia. Multiplicar 4 × 3 se salta ese paso."
  C: "Eso hace que log₄ x = 2. Trabaja hacia afuera: el logaritmo del medio debe ser 1, así que log₄ x = 3."
  D: "Eso es 16 × 3. El último paso es x = 4³."
verify: "range(2, 300).find((x) => Math.abs(Math.log2(Math.log(Math.log(x) / Math.log(4)) / Math.log(3))) < 1e-9)"
---

Resuelve $\log_2\big(\log_3(\log_4 x)\big) = 0$.

## Hint

Quita un logaritmo a la vez, empezando por fuera.

## Hint 2

$\log_2(\text{algo}) = 0$ significa que ese algo es 1. Así que $\log_3(\log_4 x) = 1$.

## Solution

**Paso 1.** $\log_2(\dots) = 0$ significa $\log_3(\log_4 x) = 2^0 = 1$.

**Paso 2.** Eso significa $\log_4 x = 3^1 = 3$.

**Paso 3.** Así que $x = 4^3 = 64$.

**Respuesta: (E) 64**
