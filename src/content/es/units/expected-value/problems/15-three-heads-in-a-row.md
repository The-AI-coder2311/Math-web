---
order: 15
difficulty: medium
lesson: 02-states-and-recursion
choices: ["6","8","10","12","14"]
answer: E
mistakes:
  A: "Esa es la espera de dos caras seguidas. Tres toman más."
  B: "Eso es 2 al cubo. Un fallo tira tu avance, así que toma más."
  C: "Revisa la ecuación del estado con dos caras seguidas: una cruz te regresa hasta el inicio."
  D: "Revisa tu álgebra. Cada estado suma 1 por el lanzamiento que haces."
verify: "Math.round(((s) => { for (let t = 0; t < 5000; t++) s = [1 + s[1] / 2 + s[0] / 2, 1 + s[2] / 2 + s[0] / 2, 1 + s[0] / 2]; return s[0]; })([0, 0, 0]))"
---

Lanzas una moneda justa hasta que salen tres caras seguidas. ¿Cuál es el número esperado de lanzamientos?

## Hint

Usa tres estados: la racha actual de caras mide 0, 1 o 2.

## Hint 2

Con $a$, $b$, $c$ para rachas de 0, 1, 2: $a = 1 + \frac{1}{2}b + \frac{1}{2}a$, $b = 1 + \frac{1}{2}c + \frac{1}{2}a$, $c = 1 + \frac{1}{2}a$.

## Solution

**Paso 1.** Sean $a$, $b$, $c$ los lanzamientos esperados que faltan con una racha de 0, 1 o 2 caras. Cualquier cruz te regresa a $a$:

$$a = 1 + \tfrac{1}{2}b + \tfrac{1}{2}a, \quad b = 1 + \tfrac{1}{2}c + \tfrac{1}{2}a, \quad c = 1 + \tfrac{1}{2}a$$

**Paso 2.** La primera ecuación da $a = 2 + b$. Sustituye $c$ en la segunda: $b = \frac{3}{2} + \frac{3}{4}a$.

**Paso 3.** Entonces $a = \frac{7}{2} + \frac{3}{4}a$, así que $\frac{1}{4}a = \frac{7}{2}$ y $a = 14$.

**Respuesta: (E) 14**
