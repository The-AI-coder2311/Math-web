---
title: "Las leyes de senos y cosenos"
summary: Encuentra lados y ángulos que faltan en cualquier triángulo, no solo en los rectángulos, y conecta los lados de un triángulo con el círculo que lo rodea.
minutes: 15
---

Dos excursionistas salen del campamento por senderos rectos que forman $60°$. Uno camina 5 millas y el otro 8. ¿Qué tan lejos están uno del otro? El Teorema de Pitágoras funcionaría si los senderos formaran $90°$. Para cualquier otro ángulo necesitas su versión mejorada: la Ley de los Cosenos.

> **La gran idea:** En cualquier triángulo con lados $a$, $b$, $c$ opuestos a los ángulos $A$, $B$, $C$, la **Ley de los Cosenos** dice $c^2 = a^2 + b^2 - 2ab\cos C$, y la **Ley de los Senos** dice $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$, donde $R$ es el radio del círculo que pasa por las tres esquinas. Usa cosenos cuando conoces el ángulo entre dos lados conocidos, o los tres lados. Usa senos cuando conoces un ángulo y el lado opuesto.

## Por qué funciona la Ley de los Cosenos

Pon la esquina $C$ en el origen y el lado $a$ sobre el eje $x$, así que $B$ está en $(a, 0)$. El lado $b$ forma el ángulo $C$ con el eje, así que la esquina $A$ está en $(b\cos C, b\sin C)$. La distancia de $A$ a $B$ es el lado $c$:

$$c^2 = (b\cos C - a)^2 + (b\sin C)^2 = b^2\cos^2 C - 2ab\cos C + a^2 + b^2\sin^2 C$$

Como $\cos^2 C + \sin^2 C = 1$, esto es $a^2 + b^2 - 2ab\cos C$.

Cuando $C = 90°$, $\cos C = 0$ y sale el Teorema de Pitágoras. Cuando $C$ es obtuso, $\cos C$ es negativo, así que $c^2$ es mayor que $a^2 + b^2$, lo que coincide con el dibujo: un ángulo más abierto separa más las esquinas lejanas.

## Ejemplo 1: Los excursionistas

Los lados 5 y 8 forman un ángulo de $60°$. Encuentra el tercer lado.

$$c^2 = 25 + 64 - 2 \times 5 \times 8 \times \frac{1}{2} = 89 - 40 = 49$$

Así que $c = 7$. Los excursionistas están a 7 millas. El triángulo 5-7-8 con un ángulo de $60°$ es un favorito de los concursos.

Encuentra el tercer lado cuando los lados 3 y 5 forman $120°$.

<details class="check"><summary>Ver la respuesta</summary>

$\cos 120° = -\frac{1}{2}$, así que $c^2 = 9 + 25 + 15 = 49$ y $c = 7$.

</details>

![Un triángulo con lados 5 y 8, donde el ángulo entre ellos se abre y se cierra.](/diagrams/trigonometry/law-of-cosines)

## Ejemplo 2: Encontrar un ángulo con los tres lados

Un triángulo tiene lados 7, 8 y 13. Encuentra su ángulo más grande.

**El ángulo más grande está frente al lado más largo,** 13. Despeja $\cos C$ de la Ley de los Cosenos:

$$\cos C = \frac{a^2 + b^2 - c^2}{2ab} = \frac{49 + 64 - 169}{112} = \frac{-56}{112} = -\frac{1}{2}$$

Así que $C = 120°$.

**Una prueba rápida del tipo de triángulo:** compara $c^2$ con $a^2 + b^2$. Aquí $169 > 113$, así que el ángulo es obtuso. Si fueran iguales, el ángulo sería recto, y si $c^2$ fuera menor, agudo.

## Ejemplo 3: La Ley de los Senos y el círculo alrededor de un triángulo

Un triángulo tiene un ángulo de $30°$ frente a un lado de longitud 10. ¿Cuál es el radio del círculo que pasa por sus tres esquinas?

**Usa $\frac{a}{\sin A} = 2R$:**

$$2R = \frac{10}{\sin 30°} = \frac{10}{1/2} = 20$$

Así que $R = 10$.

**¿Por qué $2R$?** Traza el diámetro desde una esquina. El teorema del ángulo inscrito dice que el ángulo frente al lado $a$ es igual al ángulo de un triángulo rectángulo cuya hipotenusa es el diámetro $2R$. En ese triángulo rectángulo, $a = 2R\sin A$.

## Ejemplo 4: Área con dos lados y un ángulo

Los lados 6 y 8 forman un ángulo de $150°$. Encuentra el área.

**Usa $\frac{1}{2}ab\sin C$:** $\sin 150° = \frac{1}{2}$, así que el área es $\frac{1}{2} \times 6 \times 8 \times \frac{1}{2} = 12$.

## Ejemplo 5: Los senos dan razones

En un triángulo, $A = 45°$ y $B = 60°$, y el lado frente a $A$ mide $\sqrt{2}$. Encuentra el lado frente a $B$.

**Plantea la razón:** $\frac{a}{\sin A} = \frac{b}{\sin B}$, así que

$$b = \frac{a\sin B}{\sin A} = \frac{\sqrt{2} \times \frac{\sqrt{3}}{2}}{\frac{\sqrt{2}}{2}} = \sqrt{3}$$

**La idea:** los lados son proporcionales a los senos de los ángulos opuestos. Ángulo mayor, lado mayor. Esa también es una forma rápida de revisar una respuesta: el lado más largo debe estar frente al ángulo más grande.

<section data-box="deeper">

## Para ir más a fondo

Combinar las leyes con la fórmula del área da un juego poderoso de herramientas para un solo triángulo.

**Uno más difícil:** Un triángulo tiene lados 13, 14 y 15. Encuentra el coseno del ángulo frente a 14, el área y el radio $R$ del círculo que pasa por sus esquinas.

**Coseno:** $\cos B = \frac{13^2 + 15^2 - 14^2}{2 \times 13 \times 15} = \frac{169 + 225 - 196}{390} = \frac{198}{390} = \frac{33}{65}$.

**Seno:** $\sin^2 B = 1 - \frac{1089}{4225} = \frac{3136}{4225}$, así que $\sin B = \frac{56}{65}$.

**Área:** $\frac{1}{2} \times 13 \times 15 \times \frac{56}{65} = 84$, lo que coincide con la fórmula de Herón.

**Radio:** $2R = \frac{14}{56/65} = \frac{65}{4}$, así que $R = \frac{65}{8}$.

Inténtalo: un triángulo tiene lados 5, 5 y 6. Encuentra el coseno del ángulo entre los dos lados de longitud 5.

<details class="check"><summary>Ver la respuesta</summary>

$\cos C = \frac{25 + 25 - 36}{50} = \frac{14}{50} = \frac{7}{25}$.

</details>

</section>

<section data-box="challenge">

## Problema de reto

Un triángulo tiene lados 5, 6 y 7. Encuentra su área usando la Ley de los Cosenos y la fórmula $\frac{1}{2}ab\sin C$.

<details class="check"><summary>Ver una pista</summary>

Encuentra el coseno del ángulo frente a 7, y luego su seno.

</details>

<details class="check"><summary>Ver la solución</summary>

Para el ángulo $C$ frente a 7: $\cos C = \frac{25 + 36 - 49}{60} = \frac{12}{60} = \frac{1}{5}$. Entonces $\sin C = \sqrt{1 - \frac{1}{25}} = \frac{2\sqrt{6}}{5}$.

El área es $\frac{1}{2} \times 5 \times 6 \times \frac{2\sqrt{6}}{5} = 6\sqrt{6}$, más o menos 14.7. La fórmula de Herón coincide: $\sqrt{9 \times 4 \times 3 \times 2} = \sqrt{216} = 6\sqrt{6}$.

**Respuesta:** $6\sqrt{6}$

</details>

</section>

<section data-box="traps">

## Trampas comunes

**El ángulo equivocado en la Ley de los Cosenos.** El ángulo debe ser el que está **entre** los dos lados que usas, frente al lado que buscas.

**El signo del coseno.** Para un ángulo obtuso, $\cos C$ es negativo, así que $-2ab\cos C$ suma. Cuida los signos.

**El caso ambiguo.** Conocer dos lados y un ángulo que no está entre ellos puede permitir dos triángulos distintos. Si un problema da ese dato, revisa si ambos funcionan.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** un triángulo que no es rectángulo, con un ángulo como $60°$ o $120°$, o una pregunta sobre el círculo que pasa por tres puntos.

**Elige la ley:** dos lados y el ángulo entre ellos, o tres lados, piden cosenos. Un ángulo con su lado opuesto pide senos.

**Tiempo:** unos dos minutos. Memoriza los triángulos 3-5-7 ($120°$), 5-7-8 ($60°$) y 7-8-13 ($120°$); aparecen seguido.

**Busca triángulos escondidos.** Muchos problemas nunca mencionan un triángulo. Dos puntos de un círculo y su centro, dos senderos que salen de un campamento, o una diagonal de un paralelogramo forman triángulos en los que conoces dos lados y el ángulo entre ellos. Dibujar ese triángulo suele ser toda la dificultad.

</section>

<section data-box="connections">

## Conexiones

Esto generaliza [el Teorema de Pitágoras](/pathway/triangles/02-pythagoras-why/), usa los [ángulos inscritos](/pathway/similar-shapes-circles/02-inscribed-angles/) para el radio del círculo y se comprueba con la [fórmula de Herón](/pathway/similar-shapes-circles/05-heron-and-inradius/) (en inglés).

</section>

<section data-box="summary">

## Recuerda esto

- $c^2 = a^2 + b^2 - 2ab\cos C$.
- $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$: negativo significa obtuso.
- $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$.
- Área $= \frac{1}{2}ab\sin C$.
- Triángulos útiles: 3-5-7 y 7-8-13 tienen un ángulo de $120°$, y 5-7-8 tiene uno de $60°$.

</section>
