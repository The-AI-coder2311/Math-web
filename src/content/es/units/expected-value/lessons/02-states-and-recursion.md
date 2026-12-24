---
title: "Estados y recursión"
summary: Convierte un juego que podría durar para siempre en unas pocas posiciones, escribe una ecuación para cada una y resuelve probabilidades y tiempos de espera.
minutes: 15
---

Lanzas una moneda hasta que salen dos caras seguidas. ¿Cuántos lanzamientos toma eso en promedio? El juego no tiene un último lanzamiento fijo. En principio, podría durar para siempre, así que no puedes hacer una lista de todos los resultados. En cambio, fíjate que en cualquier momento solo importa una cosa del pasado: ¿tu último lanzamiento fue cara? Ese único dato es el **estado** del juego, y convierte un juego sin fin en dos ecuaciones.

> **La gran idea:** Describe el juego con sus **estados**, los pocos datos del pasado que afectan el futuro. Para cada estado, escribe una ecuación con el truco del primer paso: el valor de un estado es lo que cuesta (o gana) un paso más, más los valores de los estados a los que puede llegar, ponderados por su probabilidad. Luego resuelve las ecuaciones.

## Por qué funcionan los estados

Un estado debe guardar todo lo que necesitas saber para continuar. En el juego de dos caras, si tu último lanzamiento fue cruz, no importa cuántos lanzamientos hubo antes: estás en la misma posición que al inicio. Por eso puedes darle a cada estado un solo número, los lanzamientos que esperas que falten, y reutilizarlo cada vez que regresas a él.

## Ejemplo 1: Dos caras seguidas

**Nombra los estados.** Llama $a$ al número esperado de lanzamientos que faltan cuando el último lanzamiento no fue cara (incluido el inicio), y $b$ al número esperado cuando el último fue cara.

**Desde el inicio:** lanzas una vez. Cara te lleva al estado "el último fue cara". Cruz te deja aquí:

$$a = 1 + \frac{1}{2}b + \frac{1}{2}a$$

**Desde "el último fue cara":** lanzas una vez. Cara termina el juego. Cruz te regresa al inicio:

$$b = 1 + \frac{1}{2} \times 0 + \frac{1}{2}a$$

**Resuelve.** La primera ecuación queda $\frac{1}{2}a = 1 + \frac{1}{2}b$, así que $a = 2 + b$. Sustituye $b = 1 + \frac{1}{2}a$: $a = 3 + \frac{1}{2}a$, así que $a = 6$.

Dos caras seguidas toman 6 lanzamientos en promedio, no 4.

![Tres casillas, inicio, una cara y dos caras, unidas por flechas para las caras, con flechas de regreso al inicio para las cruces.](/diagrams/expected-value/two-heads-states)

## Ejemplo 2: Por turnos

Ana y Ben se turnan para lanzar una moneda, empezando Ana. Gana quien saque cara primero. ¿Cuál es la probabilidad de que gane Ana?

**Basta un estado.** Sea $P$ la probabilidad de que gane quien está por lanzar. Ana gana de inmediato con probabilidad $\frac{1}{2}$. Si no, ambos fallan (probabilidad $\frac{1}{4}$) y Ana vuelve a estar por lanzar, la misma posición del inicio:

$$P = \frac{1}{2} + \frac{1}{4}P$$

Así que $\frac{3}{4}P = \frac{1}{2}$ y $P = \frac{2}{3}$. Empezar vale mucho.

¿Cuál es la probabilidad de Ana si en lugar de una moneda lanzan un dado y gana quien saque un 6?

<details class="check"><summary>Ver la respuesta</summary>

Ahora $P = \frac{1}{6} + \frac{25}{36}P$, así que $\frac{11}{36}P = \frac{1}{6}$ y $P = \frac{6}{11}$.

</details>

## Ejemplo 3: Una caminata entre dos paredes

Una ficha está en la casilla 1 de un camino con casillas 0, 1, 2, 3. En cada turno, una moneda la mueve una casilla a la izquierda o a la derecha. Se detiene en 0 o en 3. ¿Cuál es la probabilidad de que llegue a 3?

**Una incógnita por casilla.** Sean $p_1$ y $p_2$ las probabilidades de llegar a 3 desde las casillas 1 y 2. Los extremos se conocen: $p_0 = 0$ y $p_3 = 1$.

$$p_1 = \frac{1}{2}p_0 + \frac{1}{2}p_2 = \frac{1}{2}p_2 \qquad p_2 = \frac{1}{2}p_1 + \frac{1}{2}p_3 = \frac{1}{2}p_1 + \frac{1}{2}$$

Sustituye: $p_2 = \frac{1}{4}p_2 + \frac{1}{2}$, así que $p_2 = \frac{2}{3}$ y $p_1 = \frac{1}{3}$.

**El patrón:** con una moneda justa, la probabilidad de llegar a la pared lejana crece de manera pareja, así que desde la casilla $k$ de un camino de 0 a $n$ es $\frac{k}{n}$. El número esperado de movimientos antes de detenerse es $k(n - k)$, lo cual puedes comprobar con el mismo tipo de ecuaciones.

## Ejemplo 4: CX es más rápido que CC

¿Cuántos lanzamientos toma, en promedio, ver cara seguida de cruz?

**Estados:** inicio (sin avance) con valor $a$, y "el último fue cara" con valor $b$.

Desde el inicio, cara avanza y cruz se queda: $a = 1 + \frac{1}{2}b + \frac{1}{2}a$.

Desde "el último fue cara", cruz gana, y cara te **deja** en el mismo estado, porque esa nueva cara es un nuevo comienzo para CX: $b = 1 + \frac{1}{2}b$, así que $b = 2$.

Entonces $\frac{1}{2}a = 1 + 1$, así que $a = 4$.

¿Por qué la diferencia? En CC, un fallo tira tu avance. En CX, un fallo (otra cara) lo conserva.

<section data-box="deeper">

## Para ir más a fondo

Los estados también sirven para juegos **injustos**. Las ecuaciones se ven igual, pero cambian los pesos.

**Uno más difícil:** Una moneda cae cara con probabilidad $\frac{2}{3}$. Una ficha empieza en la casilla 1 de un camino de 0 a 3, se mueve a la derecha con cara y a la izquierda con cruz. ¿Cuál es la probabilidad de que llegue a 3?

$$p_1 = \frac{2}{3}p_2 \qquad p_2 = \frac{2}{3} + \frac{1}{3}p_1$$

Sustituye: $p_2 = \frac{2}{3} + \frac{2}{9}p_2$, así que $\frac{7}{9}p_2 = \frac{2}{3}$ y $p_2 = \frac{6}{7}$. Entonces $p_1 = \frac{4}{7}$.

El empujón hacia la derecha convirtió una probabilidad de $\frac{1}{3}$ en $\frac{4}{7}$.

Inténtalo: en un camino de 0 a 2 que empieza en 1, con probabilidad $\frac{3}{4}$ de moverse a la derecha, ¿cuál es la probabilidad de llegar a 2?

<details class="check"><summary>Ver la respuesta</summary>

Desde la casilla 1, el siguiente movimiento lo decide todo: derecha con probabilidad $\frac{3}{4}$. No hacen falta ecuaciones.

</details>

</section>

<section data-box="challenge">

## Problema de reto

Empiezas con \$4 y apuestas \$1 en lanzamientos de una moneda justa, ganando o perdiendo \$1 cada vez. Te detienes al tener \$0 o \$10. ¿Cuál es el número esperado de lanzamientos?

<details class="check"><summary>Ver una pista</summary>

Es una caminata justa entre dos paredes.

</details>

<details class="check"><summary>Ver la solución</summary>

Es una caminata justa en un camino de 0 a 10 que empieza en 4. La duración esperada es $k(n - k) = 4 \times 6 = 24$ lanzamientos.

Puedes confirmarlo con estados: $e_i = 1 + \frac{e_{i-1} + e_{i+1}}{2}$, con $e_0 = e_{10} = 0$, cuya solución es $e_i = i(10 - i)$.

**Respuesta:** 24

</details>

</section>

<section data-box="traps">

## Trampas comunes

**Muy pocos estados.** En el Ejemplo 1, usar solo "inicio" ignora que una cara cambia tu futuro. Pregúntate: ¿este dato cambia lo que pasa después? Si es así, necesita su propio estado.

**Olvidar el paso que das.** Cada ecuación de tiempo esperado empieza con "1 +" por el lanzamiento que haces ahora. Las ecuaciones de probabilidad no lo llevan.

**Mandar un fallo al estado equivocado.** En CX, una cara mientras esperas cruz no te regresa al inicio. Pregúntate siempre dónde te deja el nuevo último lanzamiento.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** "Hasta que", "el primero en", "el juego continúa", o un camino con paredes en los dos extremos.

**Mantenlo pequeño:** La mayoría de los problemas de concurso necesitan dos o tres estados. Nómbralos con palabras antes de escribir ecuaciones.

**Atajo para recordar:** Con una moneda justa en un camino de 0 a $n$ que empieza en $k$, la probabilidad de llegar primero a $n$ es $\frac{k}{n}$ y el tiempo esperado es $k(n - k)$.

**Tiempo:** De dos a cuatro minutos. Revisa que las probabilidades estén entre 0 y 1 y que los tiempos esperados sean al menos el menor número posible de pasos.

</section>

<section data-box="connections">

## Conexiones

Esto viene de la regla del tiempo de espera en [herramientas del valor esperado](/es/pathway/expected-value/01-expected-value-tools/) y de las [listas recursivas](/pathway/sequences-series/04-recursive-and-special/) del Nivel 3 (en inglés). Después, la [probabilidad geométrica](/es/pathway/expected-value/03-geometric-probability/) maneja probabilidades que vienen de longitudes y áreas.

</section>

<section data-box="summary">

## Recuerda esto

- Un estado guarda todo lo del pasado que afecta el futuro.
- Una ecuación por estado: valor = (costo de este paso) + valores ponderados de los siguientes estados.
- Dos caras seguidas: 6 lanzamientos. Cara y luego cruz: 4 lanzamientos.
- Caminata justa desde $k$ en un camino hasta $n$: llega a $n$ con probabilidad $\frac{k}{n}$, en $k(n - k)$ movimientos en promedio.
- Por turnos, la probabilidad del primer jugador cumple $P = p + (1 - p)^2 P$.

</section>
