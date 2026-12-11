---
order: 16
difficulty: medium
lesson: 02-complex-plane
choices: ["60","120","210","240","300"]
answer: D
mistakes:
  A: "Ese es el ángulo de referencia. El punto está en el tercer cuadrante."
  B: "Eso está en el segundo cuadrante, donde la parte real es negativa pero la imaginaria es positiva."
  C: "Revisa el ángulo de referencia: tan = √3 significa 60°, no 30°."
  E: "Eso está en el cuarto cuadrante, donde la parte real es positiva."
verify: "Math.round((Math.atan2(-Math.sqrt(3), -1) * 180 / Math.PI + 360) % 360)"
---

¿Cuál es el argumento de $-1 - \sqrt{3}i$, medido en sentido contrario a las manecillas desde el eje real positivo, en grados entre $0$ y $360$?

## Hint

Dibuja el punto. ¿En qué cuadrante está?

## Hint 2

El ángulo de referencia tiene $\tan = \sqrt{3}$, así que mide $60°$.

## Solution

**Paso 1.** El punto $(-1, -\sqrt{3})$ está en el tercer cuadrante, con ángulo de referencia $60°$.

**Paso 2.** El argumento es $180° + 60° = 240°$.

**Respuesta: (D) 240**
