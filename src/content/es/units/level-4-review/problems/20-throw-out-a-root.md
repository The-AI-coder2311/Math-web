---
order: 20
difficulty: medium
from: logarithms/03-log-equations
choices: ["-8","-6","-2","0","2"]
answer: E
mistakes:
  A: "Compruébalo: $\\log_2(-8)$ no está definido. Descarta esa raíz."
  B: "Esa es la suma de las raíces de $x^2 + 6x - 16 = 0$. Solo una de ellas funciona."
  C: "Eso sale de factorizar como $(x - 8)(x + 2)$, que tiene mal el signo del medio. Además, un número negativo no puede ir dentro de un logaritmo."
  D: "$\\log_2 0$ no está definido. Reescribe la ecuación como $x(x + 6) = 2^4$."
verify: "range(-20, 20).filter((x) => x > 0 && Math.abs(Math.log2(x) + Math.log2(x + 6) - 4) < 1e-9)[0]"
---

¿Qué número $x$ cumple $\log_2 x + \log_2 (x + 6) = 4$?

## Hint

Junta los dos logaritmos en uno y luego deshaz el logaritmo.

## Hint 2

$x(x + 6) = 16$. Después de resolver, revisa cada respuesta en la ecuación original.

## Solution

**Paso 1.** Al juntar queda $\log_2\big(x(x + 6)\big) = 4$, así que $x(x + 6) = 16$.

**Paso 2.** Entonces $x^2 + 6x - 16 = 0$, que se factoriza como $(x + 8)(x - 2) = 0$. Así que $x$ es $-8$ o $2$.

**Paso 3.** No se puede sacar el logaritmo de un número negativo, así que $-8$ no sirve. Comprueba 2: $\log_2 2 + \log_2 8 = 1 + 3 = 4$.

**Respuesta: (E) 2**
