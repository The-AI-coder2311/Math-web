---
order: 8
difficulty: hard
lesson: 01-unit-circle
choices: ["30","60","150","180","210"]
answer: D
mistakes:
  A: "Ese es un ángulo posible. Un ángulo obtuso tiene el mismo seno."
  B: "Revisa el seno: (1/2) × 10 × 16 × sin A = 40 da sin A = 1/2."
  C: "Ese es un ángulo posible. Su pareja, 30°, también funciona."
  E: "Un ángulo de un triángulo debe ser menor que 180°, así que 210° no puede ser uno de ellos."
verify: "sum(range(1, 179).filter((A) => Math.abs(0.5 * 10 * 16 * Math.sin(A * Math.PI / 180) - 40) < 1e-9))"
---

En el triángulo $ABC$, $AB = 10$, $AC = 16$ y el área es 40. ¿Cuánto suman todas las medidas posibles del ángulo $A$, en grados?

## Hint

Usa área $= \frac{1}{2} \times AB \times AC \times \sin A$.

## Hint 2

Obtendrás $\sin A = \frac{1}{2}$. Dos ángulos entre $0°$ y $180°$ tienen ese seno.

## Solution

**Paso 1.** $\frac{1}{2} \times 10 \times 16 \times \sin A = 40$, así que $\sin A = \frac{1}{2}$.

**Paso 2.** El ángulo $A$ puede ser $30°$ o $150°$, y los dos dan un triángulo real.

**Paso 3.** La suma es $180$.

**Respuesta: (D) 180**
