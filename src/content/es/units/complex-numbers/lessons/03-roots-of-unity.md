---
title: "Raíces de la unidad"
summary: Encuentra todas las soluciones de z^n = 1 como puntos igualmente espaciados en un círculo, y usa que suman cero y se repiten en ciclo para simplificar sumas, productos y problemas de conteo.
minutes: 15
---

¿Cuántos números tienen cubo igual a 1? Entre los números reales, solo el 1. Pero con los números complejos hay tres, y están en las esquinas de un triángulo equilátero sobre el círculo unitario. En general, $z^n = 1$ tiene exactamente $n$ soluciones, repartidas de manera pareja alrededor de un círculo como los rayos de una rueda. Esas **raíces de la unidad** hacen cortos algunos problemas que se ven intimidantes.

> **La gran idea:** Las soluciones de $z^n = 1$ son los $n$ puntos del círculo unitario en los ángulos $0°, \frac{360°}{n}, 2 \cdot \frac{360°}{n}, \dots$. Si $\omega$ es la primera después de 1, las raíces son $1, \omega, \omega^2, \dots, \omega^{n-1}$, y suman 0 siempre que $n \ge 2$. Las potencias de $\omega$ se repiten cada $n$ pasos, y $z^n - 1 = (z - 1)(z - \omega)\cdots(z - \omega^{n-1})$.

## Por qué las raíces están igualmente espaciadas

Si $z^n = 1$, entonces $|z|^n = 1$, así que $|z| = 1$ y $z$ está en el círculo unitario. Su ángulo $\theta$ debe cumplir $n\theta = 360° \times k$ para algún entero $k$, porque $n$ veces el ángulo tiene que caer otra vez en el eje real positivo. Así que $\theta = \frac{360° k}{n}$, y las opciones $k = 0, 1, \dots, n - 1$ dan $n$ puntos distintos. Después de eso, los ángulos se repiten.

**Por qué suman 0:** las raíces están repartidas de manera pareja, así que se equilibran alrededor del centro, como pesos igualmente espaciados en una rueda. En álgebra: multiplica la suma $S = 1 + \omega + \cdots + \omega^{n-1}$ por $\omega$. Eso gira cada raíz a la siguiente, así que el conjunto de raíces no cambia, y $\omega S = S$. Como $\omega \neq 1$, la suma debe ser $S = 0$.

## Ejemplo 1: Las raíces cúbicas de 1

Encuentra todas las soluciones de $z^3 = 1$.

**Factoriza:** $z^3 - 1 = (z - 1)(z^2 + z + 1)$. La cuadrática da

$$z = \frac{-1 \pm \sqrt{-3}}{2} = -\frac{1}{2} \pm \frac{\sqrt{3}}{2}i$$

**Comprueba con ángulos:** las raíces deben estar en $0°$, $120°$ y $240°$. Como $\cos 120° = -\frac{1}{2}$ y $\sin 120° = \frac{\sqrt{3}}{2}$, la segunda raíz está en $120°$, como se predijo.

**Los datos clave sobre $\omega = -\frac{1}{2} + \frac{\sqrt{3}}{2}i$:** $\omega^3 = 1$ y $1 + \omega + \omega^2 = 0$. La otra raíz es $\omega^2$, que también es el conjugado $\bar{\omega}$.

![Puntos a la misma distancia alrededor del círculo unitario, unidos en un polígono regular con un vértice en 1.](/diagrams/complex-numbers/roots-on-the-circle)

## Ejemplo 2: Simplificar con ω

Sea $\omega$ una raíz cúbica de 1 distinta de 1. Encuentra $\omega^{100} + \omega^{50} + 1$.

**Reduce los exponentes módulo 3.** $100 = 3 \times 33 + 1$, así que $\omega^{100} = \omega$. Y $50 = 3 \times 16 + 2$, así que $\omega^{50} = \omega^2$.

**Usa la suma:** $\omega + \omega^2 + 1 = 0$.

Encuentra $(1 + \omega)^3$.

<details class="check"><summary>Ver la respuesta</summary>

Como $1 + \omega + \omega^2 = 0$, tenemos $1 + \omega = -\omega^2$. Así que $(1 + \omega)^3 = -\omega^6 = -(\omega^3)^2 = -1$.

</details>

## Ejemplo 3: Suma y producto de todas las raíces

¿Cuánto suman y cuánto multiplican las 8 soluciones de $z^8 = 1$?

**Suma:** 0, porque las raíces están igualmente espaciadas.

**Producto, con Vieta.** Las raíces son las de $z^8 - 1$. En un polinomio de grado 8 con coeficiente principal 1, el producto de las raíces es $(-1)^8$ por el término constante: $1 \times (-1) = -1$.

**Comprueba con un dibujo:** las raíces vienen en parejas $z$ y $\bar{z}$ cuyo producto es $|z|^2 = 1$, excepto las dos raíces reales, 1 y $-1$, cuyo producto es $-1$. Así que el producto total es $-1$.

## Ejemplo 4: Raíces de otros números

Resuelve $z^6 = 64$.

**Escala las raíces de 1.** Si $w^6 = 1$, entonces $(2w)^6 = 64$. Así que las soluciones son 2 veces las raíces sextas de la unidad: seis puntos en un círculo de radio 2, en los ángulos $0°, 60°, 120°, \dots, 300°$.

**Nombra algunas:** $2$, $1 + \sqrt{3}i$, $-1 + \sqrt{3}i$, $-2$ y sus conjugados. Unidas en orden, forman un hexágono regular de lado 2.

**Su área** son seis triángulos equiláteros de lado 2: $6 \times \frac{\sqrt{3}}{4} \times 4 = 6\sqrt{3}$. Las preguntas sobre el polígono que forman las raíces son comunes, y así se atacan.

<section data-box="deeper">

## Para ir más a fondo

Las raíces de la unidad pueden contar cosas. Este truco se llama **filtro de raíces de la unidad**.

**Uno más difícil:** Encuentra $\binom{6}{0} + \binom{6}{3} + \binom{6}{6}$, la suma de cada tercer coeficiente binomial, usando $\omega$.

**Sustituye tres valores en $(1 + x)^6$.** En $x = 1$ obtienes $2^6 = 64$, que suma todos los coeficientes. En $x = \omega$ y $x = \omega^2$, cada coeficiente $\binom{6}{k}$ queda multiplicado por $\omega^k$ o por $\omega^{2k}$.

**Suma los tres resultados.** Para cada $k$, los multiplicadores suman $1 + \omega^k + \omega^{2k}$. Eso es 3 cuando $k$ es múltiplo de 3, y 0 en los demás casos. Así que

$$64 + (1 + \omega)^6 + (1 + \omega^2)^6 = 3\left[\binom{6}{0} + \binom{6}{3} + \binom{6}{6}\right]$$

**Evalúa.** $1 + \omega = -\omega^2$, así que $(1 + \omega)^6 = \omega^{12} = 1$. De igual forma $(1 + \omega^2)^6 = 1$. El lado izquierdo es 66, así que la suma es $\frac{66}{3} = 22$.

**Comprueba:** $1 + 20 + 1 = 22$.

Inténtalo: usa la misma idea con $x = 1$ y $x = -1$ (las raíces cuadradas de 1) para encontrar $\binom{6}{0} + \binom{6}{2} + \binom{6}{4} + \binom{6}{6}$.

<details class="check"><summary>Ver la respuesta</summary>

$\frac{(1 + 1)^6 + (1 - 1)^6}{2} = \frac{64 + 0}{2} = 32$.

</details>

</section>

<section data-box="challenge">

## Problema de reto

Sea $\omega$ una solución de $z^3 = 1$ distinta de 1. Encuentra $(2 - \omega)(2 - \omega^2)$.

<details class="check"><summary>Ver una pista</summary>

Desarrolla, y usa $\omega + \omega^2 = -1$ y $\omega^3 = 1$.

</details>

<details class="check"><summary>Ver la solución</summary>

Desarrollando: $4 - 2\omega - 2\omega^2 + \omega^3 = 4 - 2(\omega + \omega^2) + 1 = 4 + 2 + 1 = 7$.

Otra forma: $\omega$ y $\omega^2$ son las raíces de $z^2 + z + 1$, así que el producto es ese polinomio en $z = 2$: $4 + 2 + 1 = 7$.

**Respuesta:** 7

</details>

</section>

<section data-box="traps">

## Trampas comunes

**Contar muy pocas raíces.** $z^4 = 1$ tiene cuatro soluciones: $1$, $i$, $-1$, $-i$. Quedarte en $\pm 1$ deja fuera la mitad.

**Reducir exponentes con el ciclo equivocado.** Las potencias de una raíz cúbica de la unidad se repiten cada 3 pasos, no cada 4. Usa el ciclo que corresponde a $n$.

**Incluir el 1 cuando está excluido.** "$\omega$ es una raíz cúbica de la unidad distinta de 1" significa $\omega^2 + \omega + 1 = 0$. Si $\omega$ pudiera ser 1, esa suma sería 3.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** $z^n = 1$ o $z^n = c$, el símbolo $\omega$, un polígono regular en el plano, o $x^2 + x + 1$ dentro de un problema.

**Dos datos hacen casi todo el trabajo:** $\omega^n = 1$ (reduce exponentes) y $1 + \omega + \cdots + \omega^{n-1} = 0$ (cancela sumas).

**Tiempo:** de uno a tres minutos. Dibujar las raíces en un círculo muchas veces revela la respuesta antes de cualquier álgebra.

</section>

<section data-box="connections">

## Conexiones

Esto combina [el plano complejo](/es/pathway/complex-numbers/02-complex-plane/), [las fórmulas de Vieta](/es/pathway/polynomials/02-vieta-any-degree/), los [ciclos de residuos](/pathway/modular-arithmetic/02-giant-powers/) y el [triángulo de Pascal](/pathway/advanced-counting/01-pascal-and-binomials/) (en inglés).

</section>

<section data-box="summary">

## Recuerda esto

- $z^n = 1$ tiene $n$ raíces, igualmente espaciadas en el círculo unitario.
- Suman 0, cuando $n \ge 2$.
- Raíces cúbicas: $\omega^3 = 1$ y $1 + \omega + \omega^2 = 0$.
- Reduce las potencias de $\omega$ con residuos módulo $n$.
- $z^n = c$: escala las raíces de la unidad por la raíz $n$-ésima de $|c|$ y gíralas.

</section>
