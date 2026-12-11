---
order: 27
difficulty: easy
lesson: 03-geometric-probability
choices: ["$\\frac{1}{6}$","$\\frac{1}{4}$","$\\frac{1}{3}$","$\\frac{1}{2}$","$\\frac{2}{3}$"]
answer: E
mistakes:
  A: "Eso cuenta solo un extremo del palo. El pedazo corto puede estar en cualquiera de los dos."
  B: "Busca exactamente dónde el pedazo corto es un tercio del palo."
  C: "Esa es la probabilidad de que la ruptura esté en el tercio central, donde los pedazos quedan muy parecidos."
  D: "Busca dónde el pedazo largo mide exactamente el doble del corto."
verify: "toFraction(range(0, 2999).filter((i) => { const x = (i + 0.5) / 3000; return Math.max(x, 1 - x) >= 2 * Math.min(x, 1 - x); }).length / 3000)"
---

Un palo de longitud 1 se rompe en un punto al azar. ¿Cuál es la probabilidad de que el pedazo largo mida al menos el doble que el corto?

## Hint

El pedazo largo mide al menos el doble del corto exactamente cuando el corto mide a lo más un tercio del palo.

## Hint 2

Así que la ruptura debe estar a menos de $\frac{1}{3}$ de un extremo.

## Solution

**Paso 1.** Si el pedazo corto mide $s$, el largo mide $1 - s$, y $1 - s \ge 2s$ significa $s \le \frac{1}{3}$.

**Paso 2.** La ruptura sirve de 0 a $\frac{1}{3}$ y de $\frac{2}{3}$ a 1, una longitud total de $\frac{2}{3}$.

**Respuesta: (E) $\frac{2}{3}$**
