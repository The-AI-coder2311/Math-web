---
title: "Fórmulas de Vieta para cualquier grado"
summary: Lee la suma, los productos por parejas y el producto de las raíces de un polinomio directamente de sus coeficientes, y combínalos para responder preguntas sobre las raíces sin encontrarlas.
minutes: 15
---

Las raíces de $x^3 - 7x^2 + 3x + 5$ son feas. Encontrarlas cuesta trabajo, y una de ellas tiene una raíz cuadrada incómoda. Pero una pregunta de concurso sobre ellas podría pedir solo la suma de sus cuadrados, y eso toma diez segundos. Los coeficientes ya saben mucho sobre las raíces.

> **La gran idea:** Si $r$, $s$ y $t$ son las raíces de $x^3 + bx^2 + cx + d$, entonces $r + s + t = -b$, $rs + st + tr = c$ y $rst = -d$. Los signos se alternan: menos, más, menos. Casi cualquier pregunta sobre las raíces se puede reescribir usando solo estas tres cantidades.

## Por qué los coeficientes conocen las raíces

Un cúbico con coeficiente principal 1 y raíces $r$, $s$, $t$ se factoriza como $(x - r)(x - s)(x - t)$. Desarróllalo:

$$(x - r)(x - s)(x - t) = x^3 - (r + s + t)x^2 + (rs + st + tr)x - rst$$

Compara término por término con $x^3 + bx^2 + cx + d$ y salen las fórmulas de Vieta. Cada coeficiente se construye con las raíces de forma simétrica: intercambiar dos raíces no lo cambia. Por eso las expresiones que tratan igual a todas las raíces, como la suma de sus cuadrados, siempre se pueden reconstruir a partir de los coeficientes. Si el coeficiente principal es $a$ en lugar de 1, primero divide todo entre $a$: la suma es $-\frac{b}{a}$, la suma por parejas es $\frac{c}{a}$ y el producto es $-\frac{d}{a}$.

**El patrón para cualquier grado:** las sumas de las raíces tomadas de una en una, de dos en dos, de tres en tres, etcétera, coinciden con los coeficientes en orden, con signos que se alternan: menos, más, menos, más. En un polinomio de grado 4, el producto de las cuatro raíces lleva signo más.

## Ejemplo 1: Léelas directo

El cúbico $x^3 - 6x^2 + 11x - 6$ tiene raíces 1, 2 y 3. Comprueba las fórmulas de Vieta.

- Suma: $1 + 2 + 3 = 6$, y $-b = 6$.
- Productos por parejas: $1 \times 2 + 2 \times 3 + 3 \times 1 = 11$, y $c = 11$.
- Producto: $1 \times 2 \times 3 = 6$, y $-d = 6$.

Las tres coinciden. Probar con un polinomio de raíces conocidas es la mejor manera de recordar los signos.

Para $2x^3 + 4x^2 - 6x + 10$, ¿cuál es el producto de las raíces?

<details class="check"><summary>Ver la respuesta</summary>

El producto es $-\frac{d}{a} = -\frac{10}{2} = -5$.

</details>

## Ejemplo 2: La suma de los cuadrados

Sean $r$, $s$, $t$ las raíces de $x^3 - 6x^2 + 11x - 6$. Encuentra $r^2 + s^2 + t^2$ sin usar las raíces.

**Eleva la suma al cuadrado.** $(r + s + t)^2 = r^2 + s^2 + t^2 + 2(rs + st + tr)$. Despeja los cuadrados:

$$r^2 + s^2 + t^2 = 6^2 - 2 \times 11 = 14$$

Comprueba con las raíces: $1 + 4 + 9 = 14$.

## Ejemplo 3: La suma de los recíprocos

Con las mismas raíces, encuentra $\frac{1}{r} + \frac{1}{s} + \frac{1}{t}$.

**Usa un denominador común:**

$$\frac{1}{r} + \frac{1}{s} + \frac{1}{t} = \frac{st + tr + rs}{rst} = \frac{11}{6}$$

Comprueba: $1 + \frac{1}{2} + \frac{1}{3} = \frac{11}{6}$.

## Ejemplo 4: Raíces con un patrón

Las raíces de $x^3 - 12x^2 + kx - 28$ forman una sucesión aritmética. Encuentra $k$.

**Nombra las raíces para usar el patrón.** Llámalas $m - d$, $m$, $m + d$. Su suma es $3m = 12$, así que $m = 4$.

**Usa el producto.** $(4 - d) \times 4 \times (4 + d) = 28$, así que $16 - d^2 = 7$ y $d = 3$. Las raíces son 1, 4 y 7.

**Encuentra $k$**, la suma por parejas: $1 \times 4 + 4 \times 7 + 7 \times 1 = 4 + 28 + 7 = 39$.

## Ejemplo 5: Raíces como una caja

El largo, el ancho y la altura de una caja son las tres raíces de $x^3 - 9x^2 + 26x - 24$. Encuentra el volumen, el área de la superficie y la longitud de la diagonal más larga dentro de la caja.

**El volumen** es el producto de las tres aristas, que es el producto de las raíces: $-(-24) = 24$.

**El área de la superficie** es $2(\ell w + wh + h\ell)$, el doble de la suma por parejas: $2 \times 26 = 52$.

**La diagonal más larga** va de una esquina a la esquina opuesta, con longitud $\sqrt{\ell^2 + w^2 + h^2}$. Usa la identidad de la suma de cuadrados: $\ell^2 + w^2 + h^2 = 9^2 - 2 \times 26 = 29$, así que la diagonal mide $\sqrt{29}$.

Nada de esto necesitó las aristas, que resultan ser 2, 3 y 4. Un problema de concurso podría esconder el polinomio dentro de un problema verbal como este, así que fíjate en tres incógnitas que aparecen solo a través de su suma, sus productos por parejas y su producto.

![Una caja rectangular con aristas de longitud 2, 3 y 4.](/diagrams/polynomials/root-box)

<section data-box="deeper">

## Para ir más a fondo

Algunas expresiones en las raíces son valores escondidos del mismo polinomio.

**Uno más difícil:** Sean $r$, $s$, $t$ las raíces de $P(x) = x^3 - 2x^2 + 5x - 3$. Encuentra $(1 + r)(1 + s)(1 + t)$.

**El camino lento:** desarrolla $1 + (r + s + t) + (rs + st + tr) + rst$ y usa Vieta: $1 + 2 + 5 + 3 = 11$.

**El camino rápido:** $P(x) = (x - r)(x - s)(x - t)$. Sustituye $x = -1$:

$$P(-1) = (-1 - r)(-1 - s)(-1 - t) = -(1 + r)(1 + s)(1 + t)$$

Así que la respuesta es $-P(-1) = -(-1 - 2 - 5 - 3) = 11$. Los dos caminos coinciden.

**El hecho general:** para un polinomio mónico, $(c - r)(c - s)(c - t) = P(c)$. Sustituir un número da un producto sobre todas las raíces de una vez.

Inténtalo: con el mismo $P$, encuentra $(2 - r)(2 - s)(2 - t)$.

<details class="check"><summary>Ver la respuesta</summary>

Es $P(2) = 8 - 8 + 10 - 3 = 7$.

</details>

</section>

<section data-box="challenge">

## Problema de reto

Sean $r$, $s$ y $t$ las raíces de $x^3 - 6x^2 + 11x - 6$. Encuentra $(r + 1)(s + 1)(t + 1)$.

<details class="check"><summary>Ver una pista</summary>

Desarrolla, o sustituye $x = -1$ en el polinomio.

</details>

<details class="check"><summary>Ver la solución</summary>

Desarrollando: $(r + 1)(s + 1)(t + 1) = rst + (rs + st + tr) + (r + s + t) + 1 = 6 + 11 + 6 + 1 = 24$.

Comprueba con $P(-1) = -1 - 6 - 11 - 6 = -24$, y $(r + 1)(s + 1)(t + 1) = -P(-1) = 24$. (Las raíces son 1, 2, 3, y $2 \times 3 \times 4 = 24$.)

**Respuesta:** 24

</details>

</section>

<section data-box="traps">

## Trampas comunes

**Signo equivocado en la suma.** En $x^3 - 6x^2 + \dots$, la suma de las raíces es $+6$, no $-6$. La suma siempre es menos el segundo coeficiente.

**Olvidar el coeficiente principal.** En $2x^3 + \dots$, divide cada coeficiente entre 2 antes de leer las sumas.

**Términos que faltan.** En $x^3 - 7x + 6$ no hay término $x^2$, así que su coeficiente es 0 y las raíces suman 0.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** una pregunta sobre las raíces de un polinomio que no puedes resolver fácilmente, sobre todo una suma, un producto o una suma de cuadrados.

**Reescribe primero.** Convierte lo que buscas en sumas y productos: $r^2 + s^2 + t^2$, recíprocos, $(1 + r)(1 + s)(1 + t)$. Luego usa Vieta.

**Tiempo:** Uno o dos minutos. Prueba tus reglas de signos con un ejemplo rápido como $(x - 1)(x - 2)$ si tienes dudas.

**No resuelvas a menos que haga falta.** Si las raíces se ven feas, es una pista fuerte de que el problema quiere que uses Vieta. Si se ven bonitas, como 1, 2 y 3, encontrarlas primero puede ser una forma rápida de comprobar tu respuesta.

</section>

<section data-box="connections">

## Conexiones

Esto extiende [Vieta para cuadráticas](/pathway/algebra-toolkit/03-quadratics-and-vieta/) del Nivel 3 (en inglés) y usa [el Teorema del Factor](/es/pathway/polynomials/01-remainder-and-factor/). Después, [construir polinomios nuevos](/es/pathway/polynomials/03-building-new-polynomials/) cambia las raíces a propósito.

</section>

<section data-box="summary">

## Recuerda esto

- Cúbico $x^3 + bx^2 + cx + d$: suma $-b$, por parejas $c$, producto $-d$.
- Con coeficiente principal $a$, divide primero entre $a$.
- $r^2 + s^2 + t^2 = (\text{suma})^2 - 2(\text{por parejas})$.
- $\frac{1}{r} + \frac{1}{s} + \frac{1}{t} = \frac{\text{por parejas}}{\text{producto}}$.
- $(c - r)(c - s)(c - t) = P(c)$ para un polinomio mónico.

</section>
