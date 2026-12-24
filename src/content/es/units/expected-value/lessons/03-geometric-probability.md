---
title: "Probabilidad geométrica"
summary: Cuando una elección al azar puede caer en cualquier punto de un segmento o una región, calcula la probabilidad comparando longitudes o áreas, y convierte dos números al azar en un punto al azar.
minutes: 14
---

Maya y Leo quedan de verse en la biblioteca entre las 3:00 y las 4:00. Cada uno llega a una hora al azar dentro de esa hora, espera 30 minutos y luego se va. ¿Cuál es la probabilidad de que se encuentren? Hay infinitas horas de llegada posibles, así que no puedes contar resultados. Pero sí los puedes **dibujar**, y entonces la respuesta es una razón de áreas.

> **La gran idea:** Cuando todos los puntos de un segmento o una región son igual de probables, la probabilidad de un evento es la longitud (o el área) donde ocurre dividida entre la longitud (o el área) total. Dos números al azar se convierten en un punto al azar en un cuadrado, así que las preguntas sobre dos números se vuelven preguntas sobre figuras.

## Por qué longitudes y áreas

Elige un punto al azar en un segmento de longitud 10. La probabilidad de que caiga en un pedazo de longitud 3 debería ser $\frac{3}{10}$, porque ese pedazo ocupa tres décimos del segmento. Contar resultados se reemplaza por medirlos. Con dos números al azar $x$ y $y$, cada uno entre 0 y 1, la pareja $(x, y)$ es un punto al azar en el cuadrado unitario, cuya área es 1. Así que la probabilidad de cualquier condición sobre $x$ y $y$ es el área de la parte del cuadrado donde se cumple.

## Ejemplo 1: Un punto en un segmento

Se elige un punto al azar en un segmento de 0 a 10. ¿Cuál es la probabilidad de que esté a menos de 2 unidades de un extremo?

**Mide la parte buena.** Sirven los puntos de 0 a 2 y de 8 a 10. Eso es una longitud de $2 + 2 = 4$.

**Divide:** $\frac{4}{10} = \frac{2}{5}$.

## Ejemplo 2: Dos números que suman menos de 1

Se eligen al azar dos números $x$ y $y$, cada uno entre 0 y 1. ¿Cuál es la probabilidad de que $x + y < 1$?

**Dibújalo.** La condición $x + y < 1$ se cumple debajo de la recta de $(0, 1)$ a $(1, 0)$. Esa recta corta el cuadrado por su diagonal y deja un triángulo rectángulo con catetos 1 y 1.

**Área:** $\frac{1}{2} \times 1 \times 1 = \frac{1}{2}$, de un total de 1. Así que la probabilidad es $\frac{1}{2}$.

¿Cuál es la probabilidad de que $x + y < \frac{1}{2}$?

<details class="check"><summary>Ver la respuesta</summary>

Ahora el triángulo tiene catetos $\frac{1}{2}$, así que su área es $\frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} = \frac{1}{8}$. La probabilidad es $\frac{1}{8}$.

</details>

## Ejemplo 3: El problema del encuentro

De vuelta a la biblioteca. Mide el tiempo en horas después de las 3:00, así que cada hora de llegada es un número de 0 a 1. Se encuentran cuando sus llegadas difieren en menos de media hora: $|x - y| < \frac{1}{2}$.

**Dibuja la parte mala.** No se encuentran cuando $y > x + \frac{1}{2}$ o $y < x - \frac{1}{2}$. Cada una es un triángulo en una esquina con catetos $\frac{1}{2}$, así que cada una tiene área $\frac{1}{8}$.

**Resta:** el área buena es $1 - \frac{1}{8} - \frac{1}{8} = \frac{3}{4}$.

**El patrón:** si cada uno espera $w$ horas, el área de desencuentro son dos triángulos con catetos $1 - w$, así que la probabilidad de encontrarse es $1 - (1 - w)^2$.

![Un cuadrado para las dos horas de llegada, con una banda a lo largo de la diagonal donde las dos personas se encuentran.](/diagrams/expected-value/meeting-square)

## Ejemplo 4: Dardos en un cuadrado

Un dardo cae en un punto al azar dentro de un cuadrado de lado 2. Dentro hay un círculo de radio 1 que toca los cuatro lados. ¿Cuál es la probabilidad de que el dardo caiga dentro del círculo?

**Área del círculo:** $\pi \times 1^2 = \pi$. **Área del cuadrado:** 4. Así que la probabilidad es $\frac{\pi}{4}$, más o menos 0.785.

Por eso en las respuestas de probabilidad geométrica aparece $\pi$ con frecuencia: hay un círculo escondido en la región.

## Ejemplo 5: Romper un palo

Un palo de longitud 1 se rompe en dos puntos al azar. ¿Cuál es la probabilidad de que los tres pedazos formen un triángulo?

**La regla del triángulo:** tres longitudes forman un triángulo exactamente cuando cada pedazo mide menos de la mitad del total, así que cada pedazo debe medir menos de $\frac{1}{2}$.

**Dibújalo.** Llama $x$ y $y$ a los puntos de ruptura y supón que $x < y$. Esa es la mitad del cuadrado arriba de la diagonal, un triángulo de área $\frac{1}{2}$. Los pedazos miden $x$, $y - x$ y $1 - y$. Pedir que cada uno sea menor que $\frac{1}{2}$ significa $x < \frac{1}{2}$, $y > \frac{1}{2}$ y $y < x + \frac{1}{2}$. Esas tres rectas recortan un triangulito con vértices $(0, \frac{1}{2})$, $(\frac{1}{2}, \frac{1}{2})$ y $(\frac{1}{2}, 1)$. Sus catetos miden $\frac{1}{2}$, así que su área es $\frac{1}{8}$.

**Divide:** $\frac{1}{8} \div \frac{1}{2} = \frac{1}{4}$.

<section data-box="deeper">

## Para ir más a fondo

La probabilidad geométrica también da **valores esperados**: promedia una cantidad sobre la región. Para un número al azar de 0 a 1, el promedio es $\frac{1}{2}$, el punto medio.

**Uno más difícil:** Se eligen dos números al azar de 0 a 1. ¿Cuál es el valor esperado del mayor?

**Piensa en los pedazos.** Dos puntos al azar cortan el segmento de 0 a 1 en tres pedazos: de 0 al punto menor, entre los puntos, y del punto mayor a 1. Por simetría, ningún pedazo es favorecido, así que cada uno mide en promedio $\frac{1}{3}$ de la longitud, y los tres promedios suman 1, como deben.

**Lee la respuesta.** El punto mayor está después de los dos primeros pedazos, así que su posición promedio es $\frac{1}{3} + \frac{1}{3} = \frac{2}{3}$. El punto menor promedia $\frac{1}{3}$.

**Comprueba con áreas.** El número mayor es menor que $t$ exactamente cuando ambos números lo son, lo que pasa en un cuadradito de lado $t$, con probabilidad $t^2$. Con $t = \frac{2}{3}$ eso es $\frac{4}{9}$, un poco menos de la mitad. Cuadra: el número mayor tiende a quedar arriba de su promedio un poco más seguido que abajo.

Inténtalo: se eligen tres números al azar de 0 a 1. ¿Cuál es el valor esperado del menor?

<details class="check"><summary>Ver la respuesta</summary>

Tres puntos dividen el segmento en cuatro pedazos, cada uno de $\frac{1}{4}$ en promedio. El punto menor está después de un pedazo, así que promedia $\frac{1}{4}$.

</details>

</section>

<section data-box="challenge">

## Problema de reto

Un palo de longitud 1 se rompe en un punto al azar. ¿Cuál es la longitud esperada del pedazo más corto?

<details class="check"><summary>Ver una pista</summary>

El pedazo corto mide $x$ cuando la ruptura está en $x$ en la mitad izquierda. Por simetría, fíjate solo en la mitad izquierda.

</details>

<details class="check"><summary>Ver la solución</summary>

Por simetría, supón que la ruptura está en la mitad izquierda, así que puede estar en cualquier punto de 0 a $\frac{1}{2}$ con la misma probabilidad, y el pedazo corto es el izquierdo. Su longitud es igual de probable que sea cualquier valor de 0 a $\frac{1}{2}$, así que en promedio mide $\frac{1}{4}$.

**Respuesta:** $\frac{1}{4}$

</details>

</section>

<section data-box="traps">

## Trampas comunes

**Contar una región que no es igual de probable.** Estas reglas necesitan que todos los puntos sean igual de probables. "Una cuerda al azar de un círculo" puede significar cosas distintas, y cada una da una respuesta distinta, por eso los concursos siempre dicen exactamente cómo se elige.

**Usar el total equivocado.** En el Ejemplo 5, si supones $x < y$, el área total es la del medio cuadrado, $\frac{1}{2}$, no 1.

**Estricto o no estricto.** Que la condición diga $<$ o $\le$ no importa aquí, porque una recta no tiene área.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** "Se elige al azar de un intervalo", "un punto al azar dentro de", "llega a una hora al azar" o dos números reales al azar.

**Dibuja primero.** Traza el cuadrado o la región, sombrea la condición y calcula el área con triángulos y rectángulos. Casi todas las respuestas salen de uno o dos triángulos en las esquinas.

**Tiempo:** De dos a tres minutos. Si la región sombreada tiene bordes curvos, busca un círculo y espera ver $\pi$ en la respuesta.

</section>

<section data-box="connections">

## Conexiones

Esto usa las áreas de [regiones sombreadas](/pathway/circles-solids/02-shaded-regions/) y de [probabilidad con áreas](/pathway/circles-solids/03-sectors-and-probability/), y las rectas de [geometría de coordenadas](/pathway/coordinate-geometry/01-lines-and-slopes/) (en inglés). La [regla del triángulo](/pathway/triangles/01-angle-chasing/) decide el problema del palo.

</section>

<section data-box="summary">

## Recuerda esto

- Probabilidad = longitud (o área) buena ÷ longitud (o área) total.
- Dos números al azar de 0 a 1 forman un punto al azar en el cuadrado unitario.
- Encuentro con tiempo de espera $w$: probabilidad $1 - (1 - w)^2$.
- Un punto al azar en un cuadrado con su círculo inscrito: probabilidad $\frac{\pi}{4}$.
- Un palo roto en dos puntos al azar forma un triángulo con probabilidad $\frac{1}{4}$.

</section>
