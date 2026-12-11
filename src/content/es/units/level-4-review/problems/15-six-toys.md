---
order: 15
difficulty: medium
from: expected-value/01-expected-value-tools
choices: ["7","10","12","14","$\\frac{147}{10}$"]
answer: E
mistakes:
  A: "Eso es 6 + 1. Los últimos juguetes tardan mucho más en salir."
  B: "Suma las seis etapas: 6/6 + 6/5 + 6/4 + 6/3 + 6/2 + 6/1."
  C: "Eso es 6 × 2. Cada etapa espera 6/k cajas cuando faltan k juguetes."
  D: "Revisa las últimas etapas: esperar solo el último juguete toma 6 cajas."
verify: "toFraction(sum(range(1, 6).map((k) => 6 / k)))"
---

Cada caja de cereal trae uno de 6 juguetes, todos igual de probables. ¿Cuál es el número esperado de cajas que debes abrir para juntar los 6 juguetes?

## Hint

Cuando te faltan $k$ juguetes, uno nuevo sale con probabilidad $\frac{k}{6}$.

## Hint 2

Suma $\frac{6}{6} + \frac{6}{5} + \frac{6}{4} + \frac{6}{3} + \frac{6}{2} + \frac{6}{1}$.

## Solution

Suma las esperas de cada etapa: $6\left(1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4} + \frac{1}{5} + \frac{1}{6}\right) = 6 \times \frac{49}{20} = \frac{147}{10}$, más o menos 14.7 cajas.

**Respuesta: (E) $\frac{147}{10}$**
