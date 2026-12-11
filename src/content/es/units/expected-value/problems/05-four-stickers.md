---
order: 5
difficulty: medium
lesson: 01-expected-value-tools
choices: ["4","6","7","8","$\\frac{25}{3}$"]
answer: E
mistakes:
  A: "Esa es la menor cantidad posible, si cada paquete fuera nuevo. La pregunta pide el promedio."
  B: "Revisa las etapas. Cada etapa espera $\\frac{4}{k}$ paquetes cuando faltan $k$ estampas."
  C: "Suma con cuidado las cuatro etapas: 1, luego 4/3, luego 2, luego 4."
  D: "Casi, pero la segunda etapa espera $\\frac{4}{3}$ paquetes, no 1."
verify: "toFraction(sum(range(1, 4).map((k) => 4 / k)))"
---

Cada paquete de tarjetas trae una de 4 estampas, todas igual de probables. ¿Cuántos paquetes esperas abrir para juntar las 4 estampas?

## Hint

Divide la espera en etapas: la espera de una estampa nueva cuando tienes 0, 1, 2 y 3.

## Hint 2

Cuando te faltan $k$ estampas, una nueva sale con probabilidad $\frac{k}{4}$, así que esa etapa toma $\frac{4}{k}$ paquetes en promedio.

## Solution

**Paso 1.** Suma las cuatro etapas:

$$\frac{4}{4} + \frac{4}{3} + \frac{4}{2} + \frac{4}{1} = 1 + \frac{4}{3} + 2 + 4 = \frac{25}{3}$$

**Paso 2.** La linealidad permite sumar los promedios de las etapas aunque duren distinto. La respuesta es unos 8.3 paquetes.

**Respuesta: (E) $\frac{25}{3}$**
