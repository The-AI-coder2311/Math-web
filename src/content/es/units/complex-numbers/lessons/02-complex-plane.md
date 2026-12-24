---
title: "El plano complejo: longitudes y ángulos"
summary: Dibuja los números complejos como puntos, mide su distancia al cero y entiende por qué multiplicar multiplica las longitudes y suma los ángulos, lo que hace fáciles las potencias grandes.
minutes: 15
---

¿Cuánto es $(1 + i)^{10}$? Multiplicarlo diez veces tomaría un rato, y los números crecen rápido. Pero dibuja $1 + i$ como un punto y la respuesta aparece casi de inmediato. Todo número complejo tiene una longitud y una dirección, y la multiplicación sigue una regla preciosa y sencilla: las longitudes se multiplican y los ángulos se suman.

> **La gran idea:** El número complejo $a + bi$ es el punto $(a, b)$ de un plano. Su distancia al 0 es su **módulo**, $|a + bi| = \sqrt{a^2 + b^2}$, y el ángulo que forma con el eje real positivo es su **argumento**. Al multiplicar dos números complejos, los módulos se multiplican y los argumentos se suman. Así que la potencia $n$ de un número con longitud $r$ y ángulo $\theta$ tiene longitud $r^n$ y ángulo $n\theta$.

## El plano y la forma polar

Dibuja los números reales en el eje horizontal y los múltiplos de $i$ en el eje vertical. Entonces $3 + 4i$ es el punto 3 a la derecha y 4 hacia arriba. Su módulo es $\sqrt{9 + 16} = 5$, la longitud de la hipotenusa.

Un número con módulo $r$ y argumento $\theta$ está en $(r\cos\theta, r\sin\theta)$, así que

$$a + bi = r(\cos\theta + i\sin\theta)$$

Esto se llama **forma polar**. Por ejemplo, $1 + i$ tiene $r = \sqrt{2}$ y $\theta = 45°$, porque es la esquina de un cuadrado. Y $-2$ tiene $r = 2$ y $\theta = 180°$, porque apunta directo a la izquierda.

Sumar números complejos funciona como sumar flechas: se ponen una tras otra. Es lo mismo que sumar por separado las partes reales y las imaginarias. Multiplicar es donde la forma polar brilla, como muestra la siguiente sección.

## Por qué multiplicar suma los ángulos

Multiplica dos números en forma polar, $r(\cos A + i\sin A)$ y $s(\cos B + i\sin B)$:

$$rs\big[(\cos A\cos B - \sin A\sin B) + i(\sin A\cos B + \cos A\sin B)\big]$$

Los corchetes son exactamente las fórmulas de suma de la trigonometría. Así que el producto es

$$rs\big(\cos(A + B) + i\sin(A + B)\big)$$

Las longitudes se multiplican y los ángulos se suman. Esto también funciona al revés: si olvidas las fórmulas de suma de ángulos, las puedes reconstruir multiplicando dos números complejos.

## Ejemplo 1: Módulo

Encuentra $|3 - 4i|$ y $|(3 - 4i)(5 + 12i)|$.

**El primero:** $\sqrt{9 + 16} = 5$.

**El segundo, sin multiplicar:** los módulos se multiplican, y $|5 + 12i| = \sqrt{25 + 144} = 13$. Así que la respuesta es $5 \times 13 = 65$.

**Un dato extra:** $|z|^2 = z\bar{z}$, donde $\bar{z}$ es el conjugado. Eso conecta esta lección con la anterior.

¿Cuánto es $|1 + i|^6$?

<details class="check"><summary>Ver la respuesta</summary>

$|1 + i| = \sqrt{2}$, así que $|1 + i|^6 = (\sqrt{2})^6 = 8$.

</details>

## Ejemplo 2: Multiplicar por i gira

¿Qué le pasa a un punto cuando lo multiplicas por $i$?

**Mira $i$ en forma polar.** Tiene módulo 1 y argumento $90°$. Multiplicar por él deja igual la longitud y suma $90°$ a cada ángulo. Así que multiplicar por $i$ gira cada punto un cuarto de vuelta, en sentido contrario a las manecillas del reloj, alrededor del 0.

**Comprueba:** $i(3 + 4i) = 3i + 4i^2 = -4 + 3i$. El punto $(3, 4)$ pasó a $(-4, 3)$, que es un cuarto de vuelta.

Esto también explica el ciclo $i, -1, -i, 1$: cuatro cuartos de vuelta forman una vuelta completa.

![El punto 3 + i en el plano complejo, que da un cuarto de vuelta con cada multiplicación por i.](/diagrams/complex-numbers/turn-by-i)

## Ejemplo 3: Una potencia grande

Encuentra $(1 + i)^{10}$.

**Usa la forma polar.** $1 + i$ tiene longitud $\sqrt{2}$ y ángulo $45°$.

**Eleva a la décima:** la longitud queda $(\sqrt{2})^{10} = 2^5 = 32$, y el ángulo $10 \times 45° = 450°$, que apunta igual que $90°$.

**Lee el punto:** longitud 32 hacia arriba es $32i$. Así que $(1 + i)^{10} = 32i$.

**Comprueba con una potencia más pequeña:** $(1 + i)^2 = 1 + 2i + i^2 = 2i$, que tiene longitud 2 y ángulo $90°$. La regla predice longitud $(\sqrt{2})^2 = 2$ y ángulo $2 \times 45° = 90°$. Coincide.

## Ejemplo 4: Una potencia que regresa a 1

Encuentra $\left(\frac{1}{2} + \frac{\sqrt{3}}{2}i\right)^6$.

**Forma polar:** el módulo es $\sqrt{\frac{1}{4} + \frac{3}{4}} = 1$, y el ángulo es $60°$, porque $\cos 60° = \frac{1}{2}$ y $\sin 60° = \frac{\sqrt{3}}{2}$.

**Sexta potencia:** longitud $1^6 = 1$, ángulo $6 \times 60° = 360°$. Ese es el punto 1.

Así que este número es una raíz sexta de 1. La siguiente lección trata de números como este.

<section data-box="deeper">

## Para ir más a fondo

La regla $\big(r(\cos\theta + i\sin\theta)\big)^n = r^n(\cos n\theta + i\sin n\theta)$ se llama **Teorema de De Moivre**. Convierte preguntas difíciles de trigonometría en álgebra fácil.

**Uno más difícil:** Encuentra $\cos 3\theta$ en términos de $\cos\theta$.

**Eleva al cubo de dos maneras.** Escribe $c = \cos\theta$ y $s = \sin\theta$. Por De Moivre, $(c + is)^3 = \cos 3\theta + i\sin 3\theta$. Desarrollando,

$$(c + is)^3 = c^3 + 3c^2(is) + 3c(is)^2 + (is)^3 = (c^3 - 3cs^2) + i(3c^2 s - s^3)$$

**Iguala las partes reales:** $\cos 3\theta = c^3 - 3cs^2$. Cambia $s^2$ por $1 - c^2$:

$$\cos 3\theta = c^3 - 3c(1 - c^2) = 4c^3 - 3c$$

**Comprueba con $\theta = 60°$:** $4 \times \frac{1}{8} - 3 \times \frac{1}{2} = \frac{1}{2} - \frac{3}{2} = -1$, y $\cos 180° = -1$.

Inténtalo: usa las partes imaginarias para encontrar $\sin 3\theta$ en términos de $\sin\theta$.

<details class="check"><summary>Ver la respuesta</summary>

$\sin 3\theta = 3c^2 s - s^3 = 3(1 - s^2)s - s^3 = 3s - 4s^3$.

</details>

</section>

<section data-box="challenge">

## Problema de reto

¿Cuál es el menor número entero positivo $n$ para el que $(\sqrt{3} + i)^n$ es un número real?

<details class="check"><summary>Ver una pista</summary>

$\sqrt{3} + i$ tiene ángulo $30°$.

</details>

<details class="check"><summary>Ver la solución</summary>

El ángulo de $(\sqrt{3} + i)^n$ es $30n$ grados. El número es real cuando ese ángulo es múltiplo de $180°$, así que el menor $n$ es 6. Entonces $(\sqrt{3} + i)^6 = 2^6 \times (\cos 180° + i\sin 180°) = -64$.

**Respuesta:** 6

</details>

</section>

<section data-box="traps">

## Trampas comunes

**Cuadrante equivocado para el ángulo.** $-1 - i$ tiene ángulo $225°$, no $45°$. Dibuja el punto antes de nombrar su ángulo.

**Olvidar reducir el ángulo.** $450°$ y $90°$ apuntan igual. Resta múltiplos de $360°$ para leer la respuesta.

**Sumar los módulos.** En la multiplicación los módulos se multiplican, no se suman. $|z + w|$ no tiene una fórmula sencilla, pero $|zw| = |z||w|$ siempre.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** una potencia alta de un número complejo, un producto de muchos números complejos, o una pregunta sobre girar un punto.

**Convierte primero:** encuentra el módulo y el ángulo, aplica la regla de las potencias y regresa a $a + bi$. Números como $1 + i$, $\sqrt{3} + i$ y $\frac{1}{2} + \frac{\sqrt{3}}{2}i$ tienen ángulos de $45°$, $30°$ y $60°$, y aparecen en los concursos todo el tiempo.

**Tiempo:** unos dos minutos para una potencia grande. Si una opción tiene una longitud que no coincide con $r^n$, táchala de inmediato.

</section>

<section data-box="connections">

## Conexiones

Esto se basa en [la unidad imaginaria](/es/pathway/complex-numbers/01-imaginary-unit/), [el círculo unitario](/es/pathway/trigonometry/01-unit-circle/) y [las fórmulas de suma de ángulos](/es/pathway/trigonometry/02-identities/). Después, [las raíces de la unidad](/es/pathway/complex-numbers/03-roots-of-unity/) usan ángulos iguales alrededor de un círculo.

</section>

<section data-box="summary">

## Recuerda esto

- $a + bi$ es el punto $(a, b)$, con módulo $\sqrt{a^2 + b^2}$.
- Forma polar: $r(\cos\theta + i\sin\theta)$.
- Multiplicar multiplica los módulos y suma los ángulos.
- Multiplicar por $i$ gira un cuarto de vuelta en sentido contrario a las manecillas.
- De Moivre: la potencia $n$ tiene módulo $r^n$ y ángulo $n\theta$.

</section>
