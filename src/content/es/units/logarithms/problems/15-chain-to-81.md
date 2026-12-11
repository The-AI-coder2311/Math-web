---
order: 15
difficulty: medium
lesson: 02-log-rules
choices: ["1","4","27","77","78"]
answer: B
mistakes:
  A: "La cadena no se cancela a 1. Colapsa a la primera base y el último número."
  C: "Eso es 81 ÷ 3. La cadena colapsa a log₃ 81."
  D: "Eso cuenta los factores. El producto de los logaritmos colapsa."
  E: "Eso cuenta los factores. Escribe cada logaritmo como fracción de logaritmos base 10 y cancela."
verify: "Math.round(range(3, 80).reduce((p, k) => p * Math.log(k + 1) / Math.log(k), 1))"
---

¿Cuánto es $\log_3 4 \times \log_4 5 \times \log_5 6 \times \cdots \times \log_{80} 81$?

## Hint

Escribe cada logaritmo como $\frac{\log (k + 1)}{\log k}$.

## Hint 2

Todo se cancela excepto $\frac{\log 81}{\log 3}$.

## Solution

**Paso 1.** En logaritmos base 10, el producto es $\frac{\log 4}{\log 3} \times \frac{\log 5}{\log 4} \times \cdots \times \frac{\log 81}{\log 80}$.

**Paso 2.** Cada numerador se cancela con el siguiente denominador, y queda $\frac{\log 81}{\log 3} = \log_3 81 = 4$.

**Respuesta: (B) 4**
