---
title: "Residuos y factores sin dividir"
summary: Usa los teoremas del residuo y del factor para encontrar residuos, coeficientes que faltan y sumas de coeficientes sustituyendo un solo número.
minutes: 14
---

¿Cuál es el residuo al dividir $x^{100} + 3x + 2$ entre $x - 1$? Con división larga tardarías cien pasos. Pero hay una respuesta de una línea: sustituye $x = 1$ y obtienes $1 + 3 + 2 = 6$. Ese atajo, y algunos de sus parientes, resuelven una cantidad sorprendente de problemas de polinomios en los concursos.

> **La gran idea:** Cuando un polinomio $P(x)$ se divide entre $x - a$, el residuo es $P(a)$. Así que $x - a$ es un factor exactamente cuando $P(a) = 0$. Sustituir valores inteligentes, como 1, $-1$ o una raíz, responde preguntas sobre residuos, factores y coeficientes sin dividir.

## Por qué funciona sustituir

Al dividir $P(x)$ entre $x - a$ obtienes un cociente $Q(x)$ y un residuo $R$, que es un número, porque el residuo debe tener grado menor que $x - a$:

$$P(x) = (x - a)\,Q(x) + R$$

Esto es una identidad: se cumple para todos los valores de $x$, no solo para algunos. Esa es la clave, porque una identidad te deja escoger el valor de $x$ que más te convenga. Sustituye $x = a$: la primera parte se vuelve $0 \times Q(a) = 0$, y queda $P(a) = R$. Ese es el **Teorema del Residuo**. Si el residuo es 0, entonces $x - a$ divide exactamente, que es el **Teorema del Factor**: $x - a$ es un factor exactamente cuando $P(a) = 0$.

## Ejemplo 1: Un residuo en una línea

Encuentra el residuo de dividir $P(x) = x^5 - 3x + 4$ entre $x - 2$.

**Sustituye 2:**

$$P(2) = 32 - 6 + 4 = 30$$

El residuo es 30. Fíjate que dividir entre $x + 2$ significa $a = -2$, porque $x + 2 = x - (-2)$. Cuidado con el signo.

Encuentra el residuo de dividir $x^3 + x + 1$ entre $x + 1$.

<details class="check"><summary>Ver la respuesta</summary>

Sustituye $x = -1$: $-1 - 1 + 1 = -1$. El residuo es $-1$.

</details>

![La gráfica de x al cuadrado menos 3x más 4, con su altura marcada en el valor de x elegido.](/diagrams/polynomials/remainder-on-the-graph)

## Ejemplo 2: Un coeficiente que falta

¿Para qué valor de $k$ es $x - 3$ un factor de $x^3 - kx + 6$?

**Usa el Teorema del Factor.** Necesitamos $P(3) = 0$:

$$27 - 3k + 6 = 0$$

Así que $3k = 33$ y $k = 11$. Comprueba: $x^3 - 11x + 6$ en $x = 3$ da $27 - 33 + 6 = 0$.

## Ejemplo 3: Sumar los coeficientes

¿Cuánto suman los coeficientes de $(2x - 1)^5$ al desarrollarlo?

**El truco:** sustituye $x = 1$. Cada potencia de $x$ se vuelve 1, así que $P(1)$ es la suma de los coeficientes. Aquí $P(1) = (2 - 1)^5 = 1$.

**Un pariente:** $P(-1)$ suma los coeficientes de las potencias pares y resta los de las impares. Así que

$$\text{suma de los coeficientes de potencias pares} = \frac{P(1) + P(-1)}{2}$$

Para $(2x - 1)^5$, $P(-1) = (-3)^5 = -243$, así que los coeficientes de las potencias pares suman $\frac{1 - 243}{2} = -121$.

## Ejemplo 4: Dividir entre un polinomio cuadrático

Un polinomio $P(x)$ deja residuo 3 al dividirlo entre $x - 1$ y residuo 5 al dividirlo entre $x - 2$. ¿Qué residuo deja al dividirlo entre $(x - 1)(x - 2)$?

**Ahora el residuo es lineal.** Dividir entre un cuadrático deja un residuo de grado a lo más 1, así que escribe

$$P(x) = (x - 1)(x - 2)\,Q(x) + ax + b$$

**Sustituye las raíces del divisor.** En $x = 1$: $P(1) = a + b = 3$. En $x = 2$: $P(2) = 2a + b = 5$. Restando, $a = 2$, y entonces $b = 1$. El residuo es $2x + 1$.

## Ejemplo 5: Un factor de un polinomio gigante

¿Es $x + 1$ un factor de $x^{25} + 1$? ¿Y de $x^{24} + 1$?

**Prueba con el Teorema del Factor.** Como $x + 1 = x - (-1)$, revisa el valor en $-1$.

Para $x^{25} + 1$: una potencia impar de $-1$ es $-1$, así que el valor es $-1 + 1 = 0$. Sí, $x + 1$ es un factor.

Para $x^{24} + 1$: una potencia par de $-1$ es $1$, así que el valor es $1 + 1 = 2$. No, deja residuo 2.

**Por qué importa:** explica un patrón que quizá has visto con números. Sustituye $x = 10$: como $x + 1$ divide a $x^{25} + 1$, el número 11 divide a $10^{25} + 1$. Un hecho sobre polinomios da infinitos hechos sobre números.

<section data-box="deeper">

## Para ir más a fondo

A veces la clave es construir un polinomio nuevo cuyas raíces conoces.

**Uno más difícil:** $P(x)$ es un polinomio cúbico con coeficiente principal 1, y $P(1) = 1$, $P(2) = 2$ y $P(3) = 3$. Encuentra $P(4)$.

**El camino tentador:** escribir $P(x) = x^3 + bx^2 + cx + d$ y resolver tres ecuaciones. Funciona, pero es lento.

**El camino rápido:** fíjate en $P(x) - x$. También es cúbico con coeficiente principal 1, y vale 0 en $x = 1, 2, 3$. Por el Teorema del Factor,

$$P(x) - x = (x - 1)(x - 2)(x - 3)$$

Así que $P(4) = 4 + 3 \times 2 \times 1 = 10$.

**Cuándo usarlo:** siempre que un polinomio "se comporte como" una expresión más simple en varios puntos, resta esa expresión y factoriza.

Inténtalo: $P(x)$ es cuadrático con coeficiente principal 2, y $P(1) = 5$ y $P(3) = 5$. Encuentra $P(0)$.

<details class="check"><summary>Ver la respuesta</summary>

$P(x) - 5$ vale 0 en 1 y en 3, así que $P(x) - 5 = 2(x - 1)(x - 3)$. Entonces $P(0) = 5 + 2 \times 3 = 11$.

</details>

</section>

<section data-box="challenge">

## Problema de reto

$P(x)$ es un polinomio de grado 4 con coeficiente principal 1, y $P(1) = P(2) = P(3) = P(4) = 5$. Encuentra $P(5)$.

<details class="check"><summary>Ver una pista</summary>

Fíjate en $P(x) - 5$.

</details>

<details class="check"><summary>Ver la solución</summary>

$P(x) - 5$ tiene raíces 1, 2, 3 y 4 y coeficiente principal 1, así que $P(x) - 5 = (x - 1)(x - 2)(x - 3)(x - 4)$.

Entonces $P(5) = 4 \times 3 \times 2 \times 1 + 5 = 29$.

**Respuesta:** 29

</details>

</section>

<section data-box="traps">

## Trampas comunes

**Errores de signo con $x + a$.** El residuo al dividir entre $x + 4$ es $P(-4)$, no $P(4)$.

**Un residuo numérico para un divisor cuadrático.** Dividir entre un polinomio de grado 2 puede dejar un residuo de grado 1 como $ax + b$. Suponer que es un solo número pierde información.

**Olvidar el término constante.** $P(1)$ suma todos los coeficientes, incluido el constante. "La suma de los coeficientes de los términos con $x$" lo dejaría fuera, así que lee con cuidado.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** "residuo al dividir entre", "es un factor de", "suma de los coeficientes", o un polinomio dado solo por algunos de sus valores.

**Sustituye primero.** Antes de desarrollar o dividir, pregúntate qué valor de $x$ hace que desaparezca casi toda la expresión.

**Tiempo:** Menos de un minuto para residuos de un paso. Un residuo al dividir entre un cuadrático toma dos sustituciones y un sistema pequeño, unos dos minutos.

</section>

<section data-box="connections">

## Conexiones

Esto se basa en la [factorización](/pathway/algebra-toolkit/01-difference-of-squares/) y en las [cuadráticas](/pathway/algebra-toolkit/03-quadratics-and-vieta/) del Nivel 3 (en inglés). Después, las [fórmulas de Vieta para cualquier grado](/es/pathway/polynomials/02-vieta-any-degree/) conectan las raíces de un polinomio con sus coeficientes.

</section>

<section data-box="summary">

## Recuerda esto

- El residuo al dividir entre $x - a$ es $P(a)$.
- $x - a$ es un factor exactamente cuando $P(a) = 0$.
- Suma de coeficientes: $P(1)$. Coeficientes de potencias pares: $\frac{P(1) + P(-1)}{2}$.
- Dividir entre un cuadrático deja $ax + b$: sustituye sus dos raíces.
- Si $P$ coincide con una expresión más simple en varios puntos, réstala y factoriza.

</section>
