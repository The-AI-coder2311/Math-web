---
order: 8
difficulty: medium
lesson: 01-expected-value-tools
choices: ["1","$\\frac{3}{2}$","2","3","6"]
answer: D
mistakes:
  A: "Ese es el número esperado de cruces. Cada cruz paga $3."
  B: "Tal vez usaste un medio como número esperado de cruces. Es 1."
  C: "Ese es el número esperado de lanzamientos, incluida la cara. Solo pagan las cruces."
  E: "Eso paga $3 por cada lanzamiento, incluida la cara final. Solo pagan las cruces."
verify: "Math.round(sum(range(0, 300).map((k) => 3 * k * 0.5 ** (k + 1))))"
---

Lanzas una moneda justa hasta que sale cara. Ganas \$3 por cada cruz que salga antes. ¿Cuál es el precio justo para jugar, en dólares?

## Hint

El precio justo es igual al premio esperado. ¿Cuántas cruces esperas?

## Hint 2

Esperas 2 lanzamientos en total, y el último es cara.

## Solution

**Paso 1.** El número esperado de lanzamientos es $\frac{1}{p} = 2$, y exactamente uno es cara, así que esperas $2 - 1 = 1$ cruz.

**Paso 2.** El premio esperado es $3 \times 1 = 3$ dólares, así que el precio justo es \$3.

**Respuesta: (D) 3**
