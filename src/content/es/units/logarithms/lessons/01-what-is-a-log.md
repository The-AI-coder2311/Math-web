---
title: "Lo que pregunta un logaritmo"
summary: Lee un logaritmo como una pregunta sobre exponentes, evalúa logaritmos escribiendo números como potencias y usa logaritmos para estimar cuántas cifras tiene un número enorme.
minutes: 13
---

¿Cuántas veces tienes que duplicar 1 para pasar de un millón? Podrías duplicar una y otra vez: 2, 4, 8, 16, etcétera. O podrías notar que $2^{10} = 1024$, que es más o menos mil, así que $2^{20}$ es más o menos un millón. La pregunta "¿a qué potencia hay que elevar 2 para obtener un millón?" tiene nombre. Su respuesta se escribe $\log_2 1{,}000{,}000$, y es un poco menos de 20.

> **La gran idea:** Un logaritmo hace una pregunta sobre exponentes. $\log_b x$ es la potencia a la que elevas $b$ para obtener $x$. En símbolos, $\log_b x = y$ significa exactamente lo mismo que $b^y = x$. Todo problema de logaritmos se puede convertir en un problema de exponentes, y casi siempre ese es el primer paso.

## Por qué los logaritmos son lo contrario de las potencias

Elevar a una potencia y sacar un logaritmo se deshacen entre sí, como multiplicar y dividir. Empieza con 3, eleva 2 a esa potencia y obtienes 8. Ahora pregunta "¿a qué potencia hay que elevar 2 para obtener 8?" y regresas a 3. Así que $\log_2 8 = 3$ porque $2^3 = 8$.

El número $b$ se llama **base**. Debe ser positivo y distinto de 1. El número $x$ dentro del logaritmo debe ser positivo, porque una base positiva elevada a cualquier potencia da un número positivo. Por eso $\log_2 0$ y $\log_2(-4)$ no existen.

Dos valores aparecen todo el tiempo. Como $b^1 = b$, tenemos $\log_b b = 1$. Como $b^0 = 1$, tenemos $\log_b 1 = 0$.

Cuando no se escribe la base, como en $\log 1000$, es 10. Así que $\log 1000 = 3$.

## Ejemplo 1: Escribe como potencia

Encuentra $\log_2 32$, $\log_5 \frac{1}{25}$ y $\log_{10} 0.001$.

**Haz la pregunta de cada logaritmo.**

- ¿A qué potencia elevo 2 para obtener 32? Como $2^5 = 32$, la respuesta es 5.
- ¿A qué potencia elevo 5 para obtener $\frac{1}{25}$? Como $5^{-2} = \frac{1}{25}$, la respuesta es $-2$.
- ¿A qué potencia elevo 10 para obtener $0.001$? Como $10^{-3} = 0.001$, la respuesta es $-3$.

Fíjate que los logaritmos pueden ser negativos. Un logaritmo negativo significa que el número está entre 0 y 1.

¿Cuánto es $\log_3 81$?

<details class="check"><summary>Ver la respuesta</summary>

Como $3^4 = 81$, la respuesta es 4.

</details>

## Ejemplo 2: Cuando la respuesta es una fracción

Encuentra $\log_9 27$.

**Escribe los dos números como potencias de la misma base.** Tanto 9 como 27 son potencias de 3: $9 = 3^2$ y $27 = 3^3$. Queremos $9^y = 27$:

$$(3^2)^y = 3^3$$

Así que $3^{2y} = 3^3$, lo que significa $2y = 3$ y $y = \frac{3}{2}$.

**Comprueba:** $9^{3/2}$ significa la raíz cuadrada de 9, al cubo. Eso es $3^3 = 27$.

## Ejemplo 3: Estimar un logaritmo

¿Entre qué dos números enteros está $\log_2 100$?

**Busca las potencias más cercanas.** $2^6 = 64$ y $2^7 = 128$. Como 100 está entre ellas, $\log_2 100$ está entre 6 y 7.

Este tipo de estimación muchas veces es todo lo que necesita un concurso, sobre todo cuando las opciones están lejos entre sí. Como 100 está más cerca de 128 que de 64, incluso puedes adivinar que el logaritmo está más cerca de 7, y así es: más o menos 6.64.

![Una regla con las marcas 1, 2, 4, 8, etcétera, hasta 128, a la misma distancia, con los exponentes del 0 al 7 debajo.](/diagrams/logarithms/doubling-ruler)

## Ejemplo 4: ¿Cuántas cifras?

El número $2^{100}$ es enorme. ¿Cuántas cifras tiene? Usa $\log 2 \approx 0.30103$.

**Relaciona cifras con logaritmos.** Un número de $d$ cifras es al menos $10^{d-1}$ y menor que $10^d$. Así que su logaritmo (base 10) es al menos $d - 1$ y menor que $d$. El número de cifras es la parte entera del logaritmo, más 1.

**Encuentra el logaritmo.** $2^{100} = 10^{y}$ con $y = 100 \log 2 \approx 30.103$, usando la regla de que el logaritmo de una potencia es la potencia por el logaritmo, que explica la siguiente lección.

**Cuenta.** La parte entera es 30, así que $2^{100}$ tiene 31 cifras.

<section data-box="deeper">

## Para ir más a fondo

Los logaritmos convierten comparaciones de potencias gigantes en comparaciones de números pequeños. A veces ni siquiera necesitas calculadora: reescribe las potencias para que compartan exponente.

**Uno más difícil:** ¿Cuál es mayor, $2^{300}$ o $3^{200}$?

**Busca un exponente común.** Los dos exponentes son múltiplos de 100:

$$2^{300} = (2^3)^{100} = 8^{100} \qquad 3^{200} = (3^2)^{100} = 9^{100}$$

Como $9 > 8$, el número $3^{200}$ es mayor.

**Por qué los logaritmos coinciden:** $\log 2^{300} = 300 \log 2 \approx 90.3$ y $\log 3^{200} = 200 \log 3 \approx 95.4$. El logaritmo mayor va con el número mayor, porque $10^y$ crece cuando $y$ crece.

Inténtalo: ¿cuál es mayor, $5^{30}$ o $2^{70}$?

<details class="check"><summary>Ver la respuesta</summary>

Usa el exponente común 10: $5^{30} = 125^{10}$ y $2^{70} = 128^{10}$. Como $128 > 125$, el número $2^{70}$ es mayor, pero apenas.

</details>

</section>

<section data-box="challenge">

## Problema de reto

¿Cuántas cifras tiene $5^{100}$? Usa $\log 2 \approx 0.30103$.

<details class="check"><summary>Ver una pista</summary>

$\log 5 = \log 10 - \log 2$.

</details>

<details class="check"><summary>Ver la solución</summary>

$\log 5 = 1 - 0.30103 = 0.69897$, así que $\log 5^{100} = 69.897$. La parte entera es 69, así que $5^{100}$ tiene 70 cifras.

Una comprobación bonita: $2^{100}$ tiene 31 cifras y $2^{100} \times 5^{100} = 10^{100}$ tiene 101. Las cifras de un producto son más o menos la suma de las cifras, menos a lo más una, y $31 + 70 = 101$.

**Respuesta:** 70

</details>

</section>

<section data-box="traps">

## Trampas comunes

**Confundir la base con la respuesta.** $\log_2 8$ es 3, no 4 ni $\frac{1}{4}$. Dilo en voz alta: "¿2 a qué potencia da 8?"

**Logaritmos de cero o de negativos.** Ninguna potencia de una base positiva da 0 o un número negativo, así que esos logaritmos no existen. Las ecuaciones de concurso a veces producen esos valores, y hay que descartarlos.

**Contar cifras con uno de diferencia.** $\log 1000 = 3$, pero 1000 tiene 4 cifras. El número de cifras es la parte entera del logaritmo más 1.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** cualquier $\log$, o una pregunta como "¿qué potencia?", "¿cuántas cifras?" o "¿cuántas veces hay que multiplicar?".

**Primer paso:** reescribe el logaritmo como una ecuación de exponentes, y escribe cada número como potencia de una base común, casi siempre 2, 3, 5 o 10.

**Tiempo:** menos de un minuto para una evaluación directa. Memoriza $\log 2 \approx 0.301$ y $\log 3 \approx 0.477$ para preguntas de contar cifras.

</section>

<section data-box="connections">

## Conexiones

Esto se basa en [exponentes y potencias gigantes](/pathway/modular-arithmetic/02-giant-powers/) y en las [sucesiones geométricas](/pathway/sequences-series/03-geometric-sequences/), donde cada término es una potencia (en inglés). Después, [las reglas de los logaritmos](/es/pathway/logarithms/02-log-rules/) te dejan combinar y simplificar logaritmos.

</section>

<section data-box="summary">

## Recuerda esto

- $\log_b x = y$ significa $b^y = x$.
- $\log_b 1 = 0$ y $\log_b b = 1$.
- El número dentro de un logaritmo debe ser positivo.
- Para evaluar, escribe ambos números como potencias de una misma base.
- Cifras de $N$: la parte entera de $\log N$, más 1.

</section>
