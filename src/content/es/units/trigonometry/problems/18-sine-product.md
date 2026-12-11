---
order: 18
difficulty: hard
lesson: 02-identities
choices: ["$\\frac{1}{16}$","$\\frac{1}{8}$","$\\frac{1}{4}$","$\\frac{\\sqrt{3}}{8}$","$\\frac{1}{2}$"]
answer: B
mistakes:
  A: "Cuenta las mitades: tres usos de la fórmula del ángulo doble dan 1/8."
  C: "Eso tiene solo dos mitades. Hay tres factores que colapsar."
  D: "Eso necesitaría un $\\sin 60°$ sobrante. Primero reescribe cada seno como coseno."
  E: "Eso es $\\sin 30°$. Reescribe el producto como $\\cos 20°\\cos 40°\\cos 80°$."
verify: "((t) => { const hits = [[\"1/16\", 1 / 16], [\"1/8\", 1 / 8], [\"1/4\", 1 / 4], [\"\\\\frac{\\\\sqrt{3}}{8}\", Math.sqrt(3) / 8], [\"1/2\", 1 / 2]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.sin(10 * Math.PI / 180) * Math.sin(50 * Math.PI / 180) * Math.sin(70 * Math.PI / 180))"
---

¿Cuánto es $\sin 10°\sin 50°\sin 70°$?

## Hint

Reescribe cada seno como el coseno de su complemento.

## Hint 2

El producto es $\cos 80°\cos 40°\cos 20°$. Multiplica por $\sin 20°$ y colapsa con $\sin 2A = 2\sin A\cos A$.

## Solution

**Paso 1.** $\sin 10° = \cos 80°$, $\sin 50° = \cos 40°$, $\sin 70° = \cos 20°$. Llama $P = \cos 20°\cos 40°\cos 80°$ al producto.

**Paso 2.** $\sin 20° \cdot P = \frac{1}{2}\sin 40°\cos 40°\cos 80° = \frac{1}{4}\sin 80°\cos 80° = \frac{1}{8}\sin 160°$.

**Paso 3.** $\sin 160° = \sin 20°$, así que $P = \frac{1}{8}$.

**Respuesta: (B) $\frac{1}{8}$**
