---
order: 29
difficulty: hard
lesson: 03-geometric-probability
choices: ["$\\frac{13}{32}$","$\\frac{7}{16}$","$\\frac{1}{2}$","$\\frac{19}{32}$","$\\frac{3}{4}$"]
answer: D
mistakes:
  A: "Esa es la probabilidad de que no se encuentren."
  B: "Esa es la respuesta si los dos esperan 15 minutos. Leo espera más."
  C: "Dibuja el cuadrado. Los dos triángulos de desencuentro son de distinto tamaño, así que la respuesta no es un medio exacto."
  E: "Esa es la respuesta si los dos esperan 30 minutos. Maya solo espera 15."
verify: "toFraction(sum(range(0, 3999).map((i) => { const x = (i + 0.5) / 4000; return Math.min(1, x + 0.25) - Math.max(0, x - 0.5); })) / 4000)"
---

Maya y Leo llegan a un café a una hora al azar entre el mediodía y la 1:00. Maya espera 15 minutos a Leo, y Leo espera 30 minutos a Maya. ¿Cuál es la probabilidad de que se encuentren?

## Hint

Sea $x$ la llegada de Maya y $y$ la de Leo, en horas después del mediodía. Si Maya llega primero, Leo debe llegar en menos de $\frac{1}{4}$ de hora. Si Leo llega primero, Maya debe llegar en menos de $\frac{1}{2}$ hora.

## Hint 2

No se encuentran cuando $y - x > \frac{1}{4}$ o $x - y > \frac{1}{2}$. Son dos triángulos en las esquinas con catetos $\frac{3}{4}$ y $\frac{1}{2}$.

## Solution

**Paso 1.** El triángulo donde $y - x > \frac{1}{4}$ tiene catetos $\frac{3}{4}$, así que su área es $\frac{1}{2} \times \frac{3}{4} \times \frac{3}{4} = \frac{9}{32}$.

**Paso 2.** El triángulo donde $x - y > \frac{1}{2}$ tiene catetos $\frac{1}{2}$, así que su área es $\frac{1}{8} = \frac{4}{32}$.

**Paso 3.** La probabilidad de encontrarse es $1 - \frac{9}{32} - \frac{4}{32} = \frac{19}{32}$.

**Respuesta: (D) $\frac{19}{32}$**
