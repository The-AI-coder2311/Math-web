---
title: "Construir polinomios nuevos con raíces viejas"
summary: Construye un polinomio cuyas raíces sean el doble, estén desplazadas o sean recíprocas, y usa sumas de potencias para encontrar expresiones como la suma de los cubos de las raíces.
minutes: 15
---

Supón que sabes que las raíces de $x^2 - 5x + 3$ suman 5 y multiplican 3. No conoces las raíces, y preferirías no encontrarlas, porque llevan $\sqrt{13}$. Ahora alguien te pide un cuadrático cuyas raíces sean el **doble**, o **una más**, o los **recíprocos**. Podrías encontrar las raíces con la fórmula general, cambiarlas y volver a multiplicar. O puedes cambiar el polinomio directamente, con una sola sustitución.

> **La gran idea:** Para cambiar las raíces de $P(x)$, sustituye dentro de $P$. Si la nueva raíz es $y = 2r$, entonces $r = \frac{y}{2}$, así que $P\left(\frac{y}{2}\right) = 0$ tiene las nuevas raíces. Deshaz el cambio en $x$, sustitúyelo y simplifica. Para sumas de potencias de las raíces, usa una recurrencia que cada raíz cumple.

## Por qué funciona sustituir

Supón que $r$ es raíz de $P$, así que $P(r) = 0$. Queremos un polinomio con raíz $2r$. El polinomio $P\left(\frac{x}{2}\right)$ sirve, porque al sustituir $x = 2r$ da $P(r) = 0$. En general, si la nueva raíz es $f(r)$, despeja $r$ en términos de la nueva raíz y sustituye eso en $P$.

## Ejemplo 1: Duplicar las raíces

Encuentra un cuadrático cuyas raíces sean el doble de las raíces de $x^2 - 5x + 3$.

**Sustituye $\frac{x}{2}$:**

$$\left(\frac{x}{2}\right)^2 - 5 \times \frac{x}{2} + 3 = \frac{x^2}{4} - \frac{5x}{2} + 3$$

Multiplica por 4 para quitar fracciones: $x^2 - 10x + 12$.

**Comprueba con Vieta:** las nuevas raíces deben sumar $2 \times 5 = 10$ y multiplicar $4 \times 3 = 12$. Así es.

**El atajo:** multiplicar las raíces por $k$ multiplica los coeficientes por $1, k, k^2, k^3, \dots$ desde el término principal hacia abajo.

![Dos rectas numéricas que muestran las raíces r y s, y adónde se mueven cuando se multiplican.](/diagrams/polynomials/stretch-the-roots)

## Ejemplo 2: Voltear las raíces

Encuentra un polinomio cuyas raíces sean los recíprocos de las raíces de $2x^3 - 3x^2 + 5x - 7$.

**Sustituye $\frac{1}{x}$ y multiplica por $x^3$:**

$$2 - 3x + 5x^2 - 7x^3$$

Los coeficientes salen en orden inverso. Así que la respuesta es $-7x^3 + 5x^2 - 3x + 2$, o $7x^3 - 5x^2 + 3x - 2$ al multiplicar por $-1$.

Si un cuadrático tiene raíces $r$ y $s$ con $r + s = 4$ y $rs = 2$, ¿cuánto es $\frac{1}{r} + \frac{1}{s}$?

<details class="check"><summary>Ver la respuesta</summary>

Es $\frac{r + s}{rs} = \frac{4}{2} = 2$. Invertir $x^2 - 4x + 2$ da $2x^2 - 4x + 1$, cuyas raíces suman $\frac{4}{2} = 2$, la misma respuesta.

</details>

## Ejemplo 3: Desplazar las raíces

Sean $r$ y $s$ las raíces de $x^2 - 5x + 3$. Encuentra $(r - 2)(s - 2)$.

**Fíjate que es un valor del polinomio.** Como $x^2 - 5x + 3 = (x - r)(x - s)$, sustituir $x = 2$ da $(2 - r)(2 - s)$, que es igual a $(r - 2)(s - 2)$ porque hay dos cambios de signo:

$$2^2 - 5 \times 2 + 3 = 4 - 10 + 3 = -3$$

**Si quieres el polinomio completo**, las raíces $r - 2$ y $s - 2$ salen de sustituir $x + 2$: $(x + 2)^2 - 5(x + 2) + 3 = x^2 - x - 3$. Su producto de raíces es $-3$, como debe ser.

## Ejemplo 4: Sumas de potencias

Sean $r$ y $s$ las raíces de $x^2 - 3x + 1$. Encuentra $r^3 + s^3$.

**Cada raíz cumple la ecuación.** Como $r^2 = 3r - 1$, al multiplicar por $r^{n-2}$ queda $r^n = 3r^{n-1} - r^{n-2}$, y lo mismo vale para $s$. Súmalas. Con $p_n = r^n + s^n$:

$$p_n = 3p_{n-1} - p_{n-2}$$

**Empieza la lista.** $p_0 = 1 + 1 = 2$ y $p_1 = r + s = 3$. Luego

$$p_2 = 3 \times 3 - 2 = 7 \qquad p_3 = 3 \times 7 - 3 = 18$$

Así que $r^3 + s^3 = 18$.

## Ejemplo 5: Una raíz más su recíproco

Sean $r$ y $s$ las raíces de $x^2 - 3x + 1$. Encuentra $r + \frac{1}{r}$ y $r^2 + \frac{1}{r^2}$.

**Fíjate en el producto especial.** Las raíces multiplican 1, así que $s = \frac{1}{r}$. Eso significa que $r + \frac{1}{r}$ es lo mismo que $r + s$, que es 3.

**Eleva al cuadrado.** $\left(r + \frac{1}{r}\right)^2 = r^2 + 2 + \frac{1}{r^2}$, así que

$$r^2 + \frac{1}{r^2} = 3^2 - 2 = 7$$

Eso coincide con $p_2 = 7$ del Ejemplo 4, como debe ser, porque $r^2 + \frac{1}{r^2} = r^2 + s^2$.

**La lección:** cuando el término constante es igual al coeficiente principal, el polinomio se lee igual de adelante hacia atrás, y sus raíces vienen en parejas de recíprocos. Invertir los coeficientes devuelve el mismo polinomio, así que el conjunto de raíces no cambia al voltearlas.

<section data-box="deeper">

## Para ir más a fondo

La recurrencia de sumas de potencias sigue tanto como quieras, por eso a los concursos les encanta pedir $r^5 + s^5$ o más.

**Uno más difícil:** con las mismas $r$ y $s$, encuentra $r^5 + s^5$.

$$p_4 = 3 \times 18 - 7 = 47 \qquad p_5 = 3 \times 47 - 18 = 123$$

**Para cúbicos**, la misma idea funciona con tres términos anteriores. Si $r$, $s$, $t$ son raíces de $x^3 - ax^2 + bx - c$, entonces $p_n = a\,p_{n-1} - b\,p_{n-2} + c\,p_{n-3}$, empezando con $p_0 = 3$. Primero necesitas $p_1$ y $p_2$ de Vieta, usando $p_2 = a^2 - 2b$.

Inténtalo: las raíces de $x^3 - x - 1$ son $r$, $s$, $t$. Encuentra $r^3 + s^3 + t^3$.

<details class="check"><summary>Ver la respuesta</summary>

Cada raíz cumple $r^3 = r + 1$, así que $r^3 + s^3 + t^3 = (r + s + t) + 3 = 0 + 3 = 3$, porque las raíces suman 0.

</details>

</section>

<section data-box="challenge">

## Problema de reto

Sean $r$ y $s$ las raíces de $x^2 - x - 1 = 0$. Encuentra $r^8 + s^8$.

<details class="check"><summary>Ver una pista</summary>

$p_n = p_{n-1} + p_{n-2}$, empezando con $p_0 = 2$ y $p_1 = 1$.

</details>

<details class="check"><summary>Ver la solución</summary>

Cada raíz cumple $x^2 = x + 1$, así que las sumas de potencias siguen $p_n = p_{n-1} + p_{n-2}$. Empezando con 2 y 1, la lista es 2, 1, 3, 4, 7, 11, 18, 29, 47. Así que $p_8 = 47$.

Estos son los números de Lucas, primos cercanos de los números de Fibonacci.

**Respuesta:** 47

</details>

</section>

<section data-box="traps">

## Trampas comunes

**Sustituir en la dirección equivocada.** Para nuevas raíces $r + 1$, sustituye $x - 1$, no $x + 1$. Comprueba con una raíz: si $r = 2$, el nuevo polinomio debe anularse en 3.

**Perder términos al invertir.** En $x^3 - 4x + 1$, el coeficiente de $x^2$ es 0. Escribe los cuatro coeficientes, $1, 0, -4, 1$, antes de invertirlos. Eso da $1, -4, 0, 1$, que es $x^3 - 4x^2 + 1$.

**Empezar mal las sumas de potencias.** $p_0$ cuenta cada raíz una vez, así que es igual al número de raíces, no a 0 ni a 1.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** "un polinomio cuyas raíces son...", expresiones como $(r - 2)(s - 2)$, o potencias altas de las raíces como $r^4 + s^4$.

**Elige la herramienta:** un producto de raíces desplazadas es un solo valor de $P$. Un polinomio nuevo necesita sustitución. Las potencias altas necesitan la recurrencia.

**Tiempo:** De dos a tres minutos. Comprueba un coeficiente con Vieta antes de seguir.

**Comprueba con un caso fácil.** Si dudas de una sustitución, pruébala con un polinomio de raíces conocidas, como $(x - 1)(x - 2)$. Si el polinomio nuevo tiene las raíces que esperas, el método está bien.

</section>

<section data-box="connections">

## Conexiones

Esto se basa en las [fórmulas de Vieta](/es/pathway/polynomials/02-vieta-any-degree/) y en las [listas recursivas](/pathway/sequences-series/04-recursive-and-special/) del Nivel 3 (en inglés). Los [números complejos](/es/pathway/complex-numbers/03-roots-of-unity/) usan las mismas ideas para las raíces de $x^n - 1$.

</section>

<section data-box="summary">

## Recuerda esto

- Nueva raíz $y = f(r)$: despeja $r$ y sustitúyelo en $P$.
- Raíces por $k$: coeficientes por $1, k, k^2, \dots$
- Raíces recíprocas: invierte los coeficientes.
- $(c - r)(c - s) \cdots$ es $\pm P(c)$.
- Sumas de potencias de las raíces de $x^2 - ax + b$: $p_n = a\,p_{n-1} - b\,p_{n-2}$, con $p_0 = 2$.

</section>
