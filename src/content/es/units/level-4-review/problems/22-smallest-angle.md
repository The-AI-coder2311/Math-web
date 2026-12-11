---
order: 22
difficulty: medium
from: trigonometry/03-law-of-sines-cosines
choices: ["$-\\frac{11}{16}$","$\\frac{1}{4}$","$\\frac{17}{32}$","$\\frac{11}{16}$","$\\frac{3}{4}$"]
answer: D
mistakes:
  A: "Revisa el signo. El lado frente al ángulo es el que se resta."
  B: "Ese es el coseno del ángulo más grande, el que está frente a 8."
  C: "Ese es el coseno del ángulo de en medio, el que está frente a 7."
  E: "Eso es $\\frac{6}{8}$, un lado entre otro. Este no es un triángulo rectángulo, así que usa la Ley de los Cosenos."
verify: "toFraction((7 * 7 + 8 * 8 - 6 * 6) / (2 * 7 * 8))"
---

Un triángulo tiene lados 6, 7 y 8. ¿Cuál es el coseno de su ángulo más pequeño?

## Hint

El ángulo más pequeño está frente al lado más corto.

## Hint 2

Usa la Ley de los Cosenos con 6 como el lado frente al ángulo: $6^2 = 7^2 + 8^2 - 2 \cdot 7 \cdot 8 \cos A$.

## Solution

**Paso 1.** El ángulo más pequeño $A$ está frente al lado de longitud 6.

**Paso 2.** Por la Ley de los Cosenos, $\cos A = \frac{7^2 + 8^2 - 6^2}{2 \cdot 7 \cdot 8} = \frac{77}{112} = \frac{11}{16}$.

**Respuesta: (D) $\frac{11}{16}$**
