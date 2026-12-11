---
order: 10
difficulty: medium
lesson: 01-imaginary-unit
choices: ["-36","-6","6","36"]
answer: B
mistakes:
  A: "Eso multiplica −4 por −9 dentro de una raíz sin sacar la raíz, y con un error de signo."
  C: "Eso multiplica bajo una sola raíz: $\\sqrt{36}$. Con negativos, primero reescribe cada raíz con $i$."
  D: "Eso es (−4)(−9). Saca las raíces, y reescríbelas primero con i."
verify: "cprod([[0, Math.sqrt(4)], [0, Math.sqrt(9)]])[0]"
---

¿Cuánto es $\sqrt{-4} \cdot \sqrt{-9}$?

## Hint

Reescribe cada raíz usando $i$: $\sqrt{-4} = 2i$.

## Hint 2

$\sqrt{-9} = 3i$, e $i^2 = -1$.

## Solution

**Paso 1.** $\sqrt{-4} = 2i$ y $\sqrt{-9} = 3i$.

**Paso 2.** $2i \cdot 3i = 6i^2 = -6$.

La regla $\sqrt{a}\sqrt{b} = \sqrt{ab}$ solo funciona cuando $a$ y $b$ no son negativos los dos.

**Respuesta: (B) -6**
