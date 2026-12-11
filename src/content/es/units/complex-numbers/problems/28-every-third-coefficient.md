---
order: 28
difficulty: hard
lesson: 03-roots-of-unity
choices: ["168","170","171","172","512"]
answer: B
mistakes:
  A: "Revisa los dos términos con ω: cada uno vale −1, así que el numerador es 512 − 2 = 510."
  C: "Eso divide 513 entre 3. Los términos con ω restan 1 cada uno."
  D: "Eso divide 516 entre 3. Revisa los signos de los términos con ω."
  E: "Eso suma todos los coeficientes. El filtro conserva solo uno de cada tres."
verify: "sum([0, 3, 6, 9].map((k) => choose(9, k)))"
---

¿Cuánto es $\binom{9}{0} + \binom{9}{3} + \binom{9}{6} + \binom{9}{9}$?

## Hint

Usa un filtro de raíces de la unidad: suma $(1 + x)^9$ en $x = 1$, $\omega$ y $\omega^2$, y divide entre 3.

## Hint 2

$1 + \omega = -\omega^2$, así que $(1 + \omega)^9 = -\omega^{18} = -1$.

## Solution

**Paso 1.** $\frac{(1 + 1)^9 + (1 + \omega)^9 + (1 + \omega^2)^9}{3}$ conserva exactamente los coeficientes con $k$ múltiplo de 3.

**Paso 2.** $(1 + \omega)^9 = (-\omega^2)^9 = -1$, y de igual forma $(1 + \omega^2)^9 = -1$.

**Paso 3.** La suma es $\frac{512 - 1 - 1}{3} = 170$. Comprueba: $1 + 84 + 84 + 1 = 170$.

**Respuesta: (B) 170**
