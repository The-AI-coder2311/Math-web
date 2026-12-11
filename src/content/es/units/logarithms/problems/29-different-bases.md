---
order: 29
difficulty: hard
lesson: 03-log-equations
choices: ["$\\log_{3/2} 3$","$\\log_2 3$","$\\log_3 2$","$\\log_{2/3} 3$","$\\log_6 3$"]
answer: A
mistakes:
  B: "Comprueba: con $x = \\log_2 3 \\approx 1.58$, $2^x = 3$ pero $3^{x - 1} \\approx 1.8$."
  C: "Saca logaritmos de ambos lados y junta los términos con x en un lado."
  D: "Revisa el signo. Los términos con x dan x(log 3 − log 2) = log 3, y la base es 3/2."
  E: "Al acomodar los logaritmos, la base es 3 ÷ 2, no 3 × 2."
verify: "[\"\\\\log_{3/2} 3\", \"\\\\log_2 3\", \"\\\\log_3 2\", \"\\\\log_{2/3} 3\", \"\\\\log_6 3\"][[Math.log(3) / Math.log(1.5), Math.log(3) / Math.log(2), Math.log(2) / Math.log(3), Math.log(3) / Math.log(2 / 3), Math.log(3) / Math.log(6)].findIndex((x) => Math.abs(2 ** x - 3 ** (x - 1)) < 1e-9)]"
---

¿Qué número resuelve $2^x = 3^{x - 1}$?

## Hint

Saca un logaritmo de ambos lados y baja los exponentes.

## Hint 2

$x \log 2 = (x - 1)\log 3$. Junta los términos con $x$.

## Solution

**Paso 1.** Sacando logaritmos: $x \log 2 = x \log 3 - \log 3$, así que $x(\log 3 - \log 2) = \log 3$.

**Paso 2.** Así que $x = \frac{\log 3}{\log 3 - \log 2} = \frac{\log 3}{\log \frac{3}{2}} = \log_{3/2} 3$.

**Respuesta: (A) $\log_{3/2} 3$**
