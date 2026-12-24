---
title: "La unidad imaginaria"
summary: Trabaja con i, el número cuyo cuadrado es -1, para sumar, multiplicar y dividir números complejos, simplificar potencias de i y resolver cualquier ecuación cuadrática.
minutes: 14
---

La ecuación $x^2 = -1$ no tiene solución entre los números que conoces, porque todo cuadrado es cero o positivo. Durante siglos, los matemáticos pensaron que ahí terminaba la historia. Luego intentaron algo atrevido: inventar un número cuyo cuadrado fuera $-1$, darle un nombre y ver si las reglas del álgebra seguían funcionando. Siguen funcionando, y los nuevos números resultaron describir rotaciones, ondas y electricidad, y resolver problemas que ni siquiera los mencionan.

> **La gran idea:** Define $i$ con $i^2 = -1$. Un **número complejo** es $a + bi$, donde $a$ y $b$ son reales. Suma, resta y multiplica números complejos como en el álgebra de siempre, cambiando $i^2$ por $-1$ donde aparezca. Para dividir, multiplica el numerador y el denominador por el **conjugado** del denominador, que cambia el signo de $i$.

## Por qué las reglas siguen funcionando

Al principio los matemáticos desconfiaban de $i$, y por eso recibió el nombre poco halagador de "imaginario". Pero $i$ no es menos real de lo que fueron los números negativos para quienes solo contaban objetos: es un número que completa un conjunto útil de reglas.

Trata $i$ como una variable $x$ del álgebra, con una regla extra: cada vez que veas $i^2$, cámbialo por $-1$. Todas las leyes conocidas de la aritmética, como $a(b + c) = ab + ac$, se siguen cumpliendo. Los números reales son los números complejos con $b = 0$, así que nada de lo que ya sabes se rompe. El número $a$ se llama **parte real** y $b$ **parte imaginaria**.

## Ejemplo 1: Potencias de i

Encuentra $i^3$, $i^4$ e $i^{2026}$.

**Avanza paso a paso:**

- $i^1 = i$
- $i^2 = -1$
- $i^3 = i^2 \cdot i = -i$
- $i^4 = i^2 \cdot i^2 = (-1)(-1) = 1$

Luego $i^5 = i^4 \cdot i = i$, y el patrón se repite cada 4 pasos: $i, -1, -i, 1$.

**Usa residuos para potencias grandes.** $2026 = 4 \times 506 + 2$, así que $i^{2026} = (i^4)^{506} \cdot i^2 = 1 \times (-1) = -1$.

Es el mismo truco de los residuos que se usa para encontrar la última cifra de potencias grandes: encuentra el ciclo y divide el exponente entre la longitud del ciclo.

¿Cuánto es $i^{103}$?

<details class="check"><summary>Ver la respuesta</summary>

$103 = 4 \times 25 + 3$, así que $i^{103} = i^3 = -i$.

</details>

![Los números 1, i, menos 1 y menos i en un círculo, con flechas que muestran que cada multiplicación por i avanza un lugar.](/diagrams/complex-numbers/powers-of-i)

## Ejemplo 2: Multiplicar

Encuentra $(3 + 2i)(1 - 4i)$.

**Desarrolla como cualquier producto de dos términos:**

$$(3 + 2i)(1 - 4i) = 3 - 12i + 2i - 8i^2$$

**Cambia $i^2$ por $-1$:** $-8i^2 = 8$. Junta las partes real e imaginaria:

$$3 + 8 + (-12 + 2)i = 11 - 10i$$

## Ejemplo 3: El conjugado y la división

El **conjugado** de $a + bi$ es $a - bi$. Multiplicar un número por su conjugado siempre da un número real positivo:

$$(a + bi)(a - bi) = a^2 - b^2 i^2 = a^2 + b^2$$

Esa es la clave para dividir. Encuentra $\frac{5 + i}{1 + i}$.

**Multiplica numerador y denominador por $1 - i$**, el conjugado del denominador:

$$\frac{(5 + i)(1 - i)}{(1 + i)(1 - i)} = \frac{5 - 5i + i - i^2}{1 + 1} = \frac{6 - 4i}{2} = 3 - 2i$$

**Comprueba multiplicando de regreso:** $(3 - 2i)(1 + i) = 3 + 3i - 2i - 2i^2 = 5 + i$. Funciona.

Es el mismo movimiento que racionalizar un denominador con raíces, como multiplicar $\frac{1}{1 + \sqrt{2}}$ por $\frac{1 - \sqrt{2}}{1 - \sqrt{2}}$.

## Ejemplo 4: Toda cuadrática tiene soluciones

Resuelve $x^2 - 4x + 13 = 0$.

**Usa la fórmula general.** Lo que va dentro de la raíz es $16 - 52 = -36$. Como $\sqrt{-36} = \sqrt{36} \cdot \sqrt{-1} = 6i$:

$$x = \frac{4 \pm 6i}{2} = 2 \pm 3i$$

**Comprueba con Vieta.** Las raíces deben sumar 4 y multiplicar 13. Su suma es $(2 + 3i) + (2 - 3i) = 4$. Su producto es $(2 + 3i)(2 - 3i) = 4 + 9 = 13$. Las dos coinciden.

**¿Para qué raíces que no son reales?** Porque los problemas de concurso muchas veces preguntan por la suma, el producto o las potencias de las raíces de un polinomio, y esas preguntas tienen sentido, y casi siempre respuestas reales, aunque las raíces sean complejas. Las fórmulas de Vieta funcionan exactamente igual.

**Fíjate en la pareja.** Cuando una cuadrática con coeficientes reales tiene raíces complejas, siempre vienen en pareja conjugada, $a + bi$ y $a - bi$. Eso es porque el $\pm$ de la fórmula solo afecta la parte imaginaria.

<section data-box="deeper">

## Para ir más a fondo

Como las potencias de $i$ recorren cuatro valores que suman cero, las sumas largas de potencias colapsan.

**Uno más difícil:** Encuentra $i + i^2 + i^3 + \cdots + i^{2027}$.

**Agrupa de cuatro en cuatro.** Cada bloque $i + i^2 + i^3 + i^4 = i - 1 - i + 1 = 0$. Los primeros 2024 términos forman 506 bloques completos, que suman 0.

**Suma lo que sobra.** Los términos que quedan son $i^{2025} + i^{2026} + i^{2027}$. Sus exponentes dejan residuos 1, 2 y 3, así que son $i + (-1) + (-i) = -1$.

Así que toda la suma es $-1$.

**Otra forma de verlo:** es una serie geométrica de razón $i$, así que vale $\frac{i(1 - i^{2027})}{1 - i}$. Como $i^{2027} = -i$, el numerador es $i(1 + i) = i - 1$, y $\frac{i - 1}{1 - i} = -1$. Los dos métodos coinciden.

Inténtalo: ¿cuánto es $i^{10} + i^{20} + i^{30} + i^{40}$?

<details class="check"><summary>Ver la respuesta</summary>

Los residuos de 10, 20, 30, 40 al dividir entre 4 son 2, 0, 2, 0. Así que la suma es $-1 + 1 - 1 + 1 = 0$.

</details>

</section>

<section data-box="challenge">

## Problema de reto

Sea $S = i + 2i^2 + 3i^3 + 4i^4 + 5i^5 + 6i^6 + 7i^7 + 8i^8$. Encuentra $|S|$.

<details class="check"><summary>Ver una pista</summary>

Cambia cada potencia de $i$ por $i$, $-1$, $-i$ o $1$, y luego junta las partes real e imaginaria.

</details>

<details class="check"><summary>Ver la solución</summary>

Los términos son $i, -2, -3i, 4, 5i, -6, -7i, 8$. Las partes reales suman $-2 + 4 - 6 + 8 = 4$, y las imaginarias $1 - 3 + 5 - 7 = -4$. Así que $S = 4 - 4i$.

Su módulo es $\sqrt{16 + 16} = 4\sqrt{2}$.

**Respuesta:** $4\sqrt{2}$

</details>

</section>

<section data-box="traps">

## Trampas comunes

**Olvidar cambiar $i^2$.** Una respuesta como $3 - 10i - 8i^2$ no está terminada. Cambia $i^2$ por $-1$ y junta términos.

**Separar raíces de negativos sin cuidado.** $\sqrt{-4} \cdot \sqrt{-9}$ es $2i \cdot 3i = -6$, no $\sqrt{36} = 6$. Primero reescribe cada raíz de un número negativo con $i$, y luego multiplica.

**Conjugar la parte equivocada.** El conjugado de $3 - 2i$ es $3 + 2i$. Solo cambia el signo de la parte imaginaria.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** cualquier $i$, una cuadrática con discriminante negativo, o una pregunta sobre la suma o el producto de raíces que no son reales.

**Hábitos que ahorran tiempo:** reduce las potencias de $i$ con residuos módulo 4, divide multiplicando por el conjugado, y usa Vieta en cuadráticas con raíces complejas, porque la suma y el producto siguen siendo reales.

**Tiempo:** menos de un minuto para la aritmética. Escribe siempre la respuesta final en la forma $a + bi$ para que coincida con las opciones.

</section>

<section data-box="connections">

## Conexiones

Esto usa los [ciclos de residuos](/pathway/modular-arithmetic/02-giant-powers/), la [diferencia de cuadrados](/pathway/algebra-toolkit/01-difference-of-squares/) y las [fórmulas de Vieta](/pathway/algebra-toolkit/03-quadratics-and-vieta/) (en inglés). Después, [el plano complejo](/es/pathway/complex-numbers/02-complex-plane/) convierte los números complejos en puntos y la multiplicación en rotación.

</section>

<section data-box="summary">

## Recuerda esto

- $i^2 = -1$, y las potencias de $i$ se repiten: $i, -1, -i, 1$.
- Multiplica como en álgebra y luego cambia $i^2$ por $-1$.
- $(a + bi)(a - bi) = a^2 + b^2$.
- Divide multiplicando numerador y denominador por el conjugado.
- Las raíces complejas de cuadráticas reales vienen en parejas conjugadas.

</section>
