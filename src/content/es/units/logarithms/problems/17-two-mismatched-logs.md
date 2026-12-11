---
order: 17
difficulty: medium
lesson: 02-log-rules
choices: ["$\\frac{2}{3}$","1","$\\frac{3}{2}$","2","4"]
answer: D
mistakes:
  A: "Revisa log₉ 16. Es (4 log 2) ÷ (2 log 3)."
  B: "Las bases y los números no se intercambian exactamente, así que el producto no es 1."
  C: "Revisa las potencias: 16 = 2⁴ y 9 = 3²."
  E: "Tal vez olvidaste que 9 = 3², lo que divide entre 2 el segundo logaritmo."
verify: "Math.round(Math.log(3) / Math.log(2) * Math.log(16) / Math.log(9))"
---

¿Cuánto es $\log_2 3 \times \log_9 16$?

## Hint

Escribe los dos logaritmos como fracciones de logaritmos base 10.

## Hint 2

$\log_9 16 = \frac{4 \log 2}{2 \log 3}$.

## Solution

**Paso 1.** $\log_2 3 \times \log_9 16 = \frac{\log 3}{\log 2} \times \frac{4\log 2}{2\log 3}$.

**Paso 2.** Los logaritmos se cancelan y queda $\frac{4}{2} = 2$.

**Respuesta: (D) 2**
