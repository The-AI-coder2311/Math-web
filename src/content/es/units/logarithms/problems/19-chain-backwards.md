---
order: 19
difficulty: hard
lesson: 02-log-rules
choices: ["$\\frac{1}{6}$","$\\frac{1}{5}$","$\\frac{5}{6}$","5","6"]
answer: A
mistakes:
  B: "En una cadena los logaritmos se multiplican, no se suman: log_a c = 2 × 3."
  C: "Revisa la cadena: log_a c = log_a b × log_b c = 6."
  D: "Eso suma los logaritmos. En una cadena se multiplican."
  E: "Eso es $\\log_a c$. La pregunta pide $\\log_c a$, su recíproco."
verify: "toFraction(Math.log(2) / Math.log(64))"
---

Si $\log_a b = 2$ y $\log_b c = 3$, ¿cuánto es $\log_c a$?

## Hint

Primero encuentra $\log_a c$ con la cadena: $\log_a c = \log_a b \times \log_b c$.

## Hint 2

$\log_c a$ es el recíproco de $\log_a c$.

## Solution

**Paso 1.** $\log_a c = \log_a b \times \log_b c = 2 \times 3 = 6$.

**Paso 2.** Intercambiar base y número da el recíproco: $\log_c a = \frac{1}{6}$.

**Comprueba con números:** toma $a = 2$, $b = 4$, $c = 64$. Entonces $\log_{64} 2 = \frac{1}{6}$.

**Respuesta: (A) $\frac{1}{6}$**
