---
order: 27
difficulty: hard
lesson: 03-law-of-sines-cosines
choices: ["2","$\\frac{5}{2}$","3","$\\frac{25}{8}$","4"]
answer: D
mistakes:
  A: "Revisa el seno: el ángulo frente a 6 tiene seno 24/25, así que 2R = 6 ÷ (24/25)."
  B: "Esa es la mitad de un lado de longitud 5. Aquí el centro del círculo no es el punto medio de un lado."
  C: "Esa es la mitad de la base. El centro está arriba de la base, así que el radio es más largo."
  E: "Esa es la altura sobre la base. El radio es un poco menor."
verify: "toFraction(((a, b, c) => (a * b * c) / (4 * Math.sqrt(((a + b + c) / 2) * ((b + c - a) / 2) * ((a + c - b) / 2) * ((a + b - c) / 2))))(5, 5, 6))"
---

Un triángulo tiene lados 5, 5 y 6. ¿Cuál es el radio del círculo que pasa por sus tres esquinas?

## Hint

Encuentra el coseno del ángulo entre los dos lados de longitud 5, y luego su seno.

## Hint 2

$\cos C = \frac{25 + 25 - 36}{50} = \frac{7}{25}$, así que $\sin C = \frac{24}{25}$. Luego $\frac{6}{\sin C} = 2R$.

## Solution

**Paso 1.** Para el ángulo $C$ frente a 6: $\cos C = \frac{14}{50} = \frac{7}{25}$, así que $\sin C = \frac{24}{25}$.

**Paso 2.** $2R = \frac{6}{24/25} = \frac{25}{4}$, así que $R = \frac{25}{8}$.

**Respuesta: (D) $\frac{25}{8}$**

## Another way

El área es 12 (base 6, altura 4), y $R = \frac{abc}{4 \times \text{área}} = \frac{150}{48} = \frac{25}{8}$.
