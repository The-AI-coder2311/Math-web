---
order: 21
difficulty: easy
lesson: 03-roots-of-unity
choices: ["-7","-1","0","1","7"]
answer: C
mistakes:
  A: "Las raíces están repartidas de manera pareja alrededor del círculo, así que se equilibran."
  B: "Esa es la suma sin la raíz 1. Las siete raíces suman 0."
  D: "Esa es solo la raíz 1. Las otras seis la cancelan."
  E: "Eso cuenta las raíces. Su suma es 0."
verify: "Math.round(sum(roots([1, 0, 0, 0, 0, 0, 0, -1]).map((z) => z[0])))"
---

¿Cuánto suman las 7 soluciones de $z^7 = 1$?

## Hint

Las soluciones están igualmente espaciadas en el círculo unitario.

## Hint 2

O usa Vieta en $z^7 - 1$: no hay término $z^6$.

## Solution

**Paso 1.** Las raíces séptimas de la unidad están igualmente espaciadas en el círculo unitario, así que se equilibran.

**Paso 2.** Por Vieta, la suma es menos el coeficiente de $z^6$ en $z^7 - 1$, que es 0.

**Respuesta: (C) 0**
