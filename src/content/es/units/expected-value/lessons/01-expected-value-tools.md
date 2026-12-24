---
title: "Herramientas del valor esperado"
summary: Usa promedios ponderados, la linealidad y la regla del tiempo de espera para saber qué pasa en promedio y decidir si un juego vale la pena.
minutes: 14
---

Un juego de feria cuesta \$3. Lanzas un dado. Si sale 6, ganas \$12. Si sale 4 o 5, te devuelven \$3. Con cualquier otro número no ganas nada. ¿Te conviene jugar? No puedes saber qué pasará en un solo lanzamiento, pero sí puedes saber exactamente qué pasa **en promedio**, y eso es lo que decide si un juego es justo.

> **La gran idea:** El valor esperado es un promedio ponderado: multiplica cada resultado por su probabilidad y suma. Tres herramientas hacen casi todo el trabajo en los concursos: el promedio ponderado, la linealidad (el promedio de una suma es la suma de los promedios) y la regla del tiempo de espera (si cada intento tiene éxito con probabilidad $p$, esperas $\frac{1}{p}$ intentos en promedio).

## Por qué un promedio ponderado

Imagina que juegas el juego de feria 600 veces. Más o menos 100 lanzamientos son 6, unos 200 son 4 o 5, y unos 300 son 1, 2 o 3. Tus ganancias totales son aproximadamente

$$100 \times 12 + 200 \times 3 + 300 \times 0 = 1800$$

dólares, que son \$3 por juego. Dividir entre 600 es lo mismo que ponderar cada premio por su probabilidad:

$$\frac{1}{6} \times 12 + \frac{2}{6} \times 3 + \frac{3}{6} \times 0 = 3$$

En promedio, el juego te devuelve \$3 y cuesta \$3, así que es exactamente justo. Un juego es **justo** cuando la ganancia esperada es 0.

## Ejemplo 1: Una ruleta con partes desiguales

Una ruleta cae en 10 con probabilidad $\frac{1}{2}$, en 20 con probabilidad $\frac{1}{3}$ y en 60 con probabilidad $\frac{1}{6}$. ¿Cuál es el resultado esperado?

**Pondera cada resultado:**

$$\frac{1}{2} \times 10 + \frac{1}{3} \times 20 + \frac{1}{6} \times 60 = 5 + \frac{20}{3} + 10 = \frac{65}{3}$$

Eso es más o menos 21.7, un número en el que la ruleta nunca cae. No hay problema: un valor esperado es un promedio, no una promesa.

¿Cuál es el valor esperado de un lanzamiento de un dado justo de 8 caras numeradas del 1 al 8?

<details class="check"><summary>Ver la respuesta</summary>

Cada cara tiene probabilidad $\frac{1}{8}$, así que el valor esperado es $\frac{1 + 2 + \dots + 8}{8} = \frac{36}{8} = \frac{9}{2}$.

</details>

## Ejemplo 2: Esperar un 6

Lanzas un dado hasta que sale un 6. ¿Cuántos lanzamientos esperas hacer?

**El truco del primer paso:** Llama $E$ a la respuesta. Siempre haces un lanzamiento. Con probabilidad $\frac{1}{6}$ terminas. Con probabilidad $\frac{5}{6}$ vuelves al inicio, así que todavía esperas $E$ lanzamientos más:

$$E = 1 + \frac{5}{6}E$$

Resta $\frac{5}{6}E$ de ambos lados para obtener $\frac{1}{6}E = 1$, así que $E = 6$.

**La regla:** Los mismos pasos con probabilidad de éxito $p$ dan $E = 1 + (1 - p)E$, así que $E = \frac{1}{p}$. Esperar una cara en una moneda toma 2 lanzamientos en promedio, y esperar una suma de 7 con dos dados toma 6 tiradas, porque esa probabilidad es $\frac{6}{36} = \frac{1}{6}$.

![Barras que se encogen de izquierda a derecha y muestran la probabilidad de que el primer éxito llegue en cada tirada.](/diagrams/expected-value/waiting-time)

## Ejemplo 3: Juntar todos los premios

Cada caja de cereal trae uno de 3 juguetes, todos igual de probables. ¿Cuántas cajas esperas comprar para tener los 3?

**Divide la espera en etapas.** La primera caja siempre trae un juguete nuevo: 1 caja. Después, un juguete nuevo sale con probabilidad $\frac{2}{3}$, así que esperas $\frac{3}{2}$ cajas en promedio. Para el último juguete, la probabilidad es $\frac{1}{3}$, así que esperas 3 cajas.

**La linealidad suma las etapas:**

$$1 + \frac{3}{2} + 3 = \frac{11}{2}$$

Las etapas tienen duraciones distintas, pero cada una es un problema de tiempo de espera, y el promedio del total es el total de los promedios.

## Ejemplo 4: ¿Vuelves a lanzar?

Lanzas un dado y puedes volver a lanzarlo **una vez**. Si lo vuelves a lanzar, debes quedarte con el segundo resultado. Ganas el número con el que te quedas. ¿Cuál es el mejor plan y cuál es su valor esperado?

**Compara cada primer resultado con volver a lanzar.** Volver a lanzar vale $3.5$ en promedio. Así que quédate con cualquier primer resultado mayor que 3.5, es decir, con 4, 5 o 6, y vuelve a lanzar si sale 1, 2 o 3.

**Calcula el valor esperado de ese plan:**

$$\frac{1}{6}(4 + 5 + 6) + \frac{3}{6} \times 3.5 = \frac{15}{6} + \frac{7}{4} = \frac{17}{4}$$

La opción de volver a lanzar sube el promedio de 3.5 a 4.25.

<section data-box="deeper">

## Para ir más a fondo

Los planes con varias decisiones se resuelven **desde el final hacia atrás**. Cada decisión compara lo que tienes ahora con el valor esperado de continuar.

**Uno más difícil:** Ahora puedes volver a lanzar hasta **dos veces**. ¿Cuál es el valor esperado del mejor plan?

**Empieza por la última decisión.** Con un lanzamiento extra disponible, el Ejemplo 4 dice que continuar vale $\frac{17}{4}$.

**Ahora el primer lanzamiento.** Quédate con él solo si supera $\frac{17}{4}$, es decir, si es 5 o 6. Si no, continúa y obtén $\frac{17}{4}$ en promedio:

$$\frac{1}{6}(5 + 6) + \frac{4}{6} \times \frac{17}{4} = \frac{11}{6} + \frac{17}{6} = \frac{28}{6} = \frac{14}{3}$$

Fíjate que la regla para quedarte se vuelve más exigente cuando te quedan más oportunidades.

Inténtalo: lanzas una moneda hasta 3 veces y te detienes en la primera cara. ¿Cuál es el número esperado de lanzamientos?

<details class="check"><summary>Ver la respuesta</summary>

Haces 1 lanzamiento seguro, un segundo con probabilidad $\frac{1}{2}$ (si el primero fue cruz) y un tercero con probabilidad $\frac{1}{4}$. La linealidad da $1 + \frac{1}{2} + \frac{1}{4} = \frac{7}{4}$.

</details>

</section>

<section data-box="challenge">

## Problema de reto

Lanzas un dado justo hasta que sale un 6, y sumas todos los resultados, incluido el 6. ¿Cuál es el total esperado?

<details class="check"><summary>Ver una pista</summary>

¿Cuántos lanzamientos esperas antes del 6, y cuánto vale cada uno en promedio?

</details>

<details class="check"><summary>Ver la solución</summary>

Esperas 6 lanzamientos en total, así que 5 antes del 6. Cada lanzamiento antes del 6 es 1, 2, 3, 4 o 5, igual de probables, así que en promedio vale 3. Por la linealidad, el total esperado es

$$5 \times 3 + 6 = 21$$

**Respuesta:** 21

</details>

</section>

<section data-box="traps">

## Trampas comunes

**Olvidar el costo.** En el juego del inicio, el **premio** esperado es \$3, pero la **ganancia** esperada es $3 - 3 = 0$. Lee cuál de los dos pide la pregunta.

**Promediar los resultados en lugar de ponderarlos.** En el Ejemplo 1, promediar 10, 20 y 60 da 30. Eso solo funciona cuando todos los resultados son igual de probables.

**Contar el tiempo de espera como $\frac{1}{p} - 1$.** La regla $\frac{1}{p}$ incluye el intento exitoso. "¿Cuántos fracasos antes del primer éxito?" es $\frac{1}{p} - 1$.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** "Esperado", "en promedio", "número promedio de" o "juego justo".

**Elige la herramienta:** Una lista corta de resultados pide un promedio ponderado. Una cuenta que se divide en piezas o etapas pide linealidad. La palabra "hasta" pide la regla del tiempo de espera o la ecuación del primer paso.

**Tiempo:** Uno o dos minutos una vez que eliges la herramienta. Si estás armando una tabla de más de 20 filas, busca mejor una forma de usar la linealidad.

**Revisa tu respuesta:** El valor esperado debe estar entre el resultado más pequeño y el más grande posibles.

</section>

<section data-box="connections">

## Conexiones

Esto se basa en el [valor esperado](/pathway/data-chance/04-expected-value/) del Nivel 2 y en la [linealidad del valor esperado](/pathway/advanced-counting/05-linearity-of-expectation/) del Nivel 3 (en inglés). Después, [estados y recursión](/es/pathway/expected-value/02-states-and-recursion/) convierte el truco del primer paso en una herramienta para juegos con muchas posiciones.

</section>

<section data-box="summary">

## Recuerda esto

- Valor esperado = suma de (resultado × probabilidad).
- Un juego justo tiene ganancia esperada 0.
- Esperar un éxito de probabilidad $p$ toma $\frac{1}{p}$ intentos en promedio.
- Divide las esperas largas en etapas y suma sus promedios.
- Con decisiones, trabaja hacia atrás: quédate con lo que supera el valor de continuar.

</section>
