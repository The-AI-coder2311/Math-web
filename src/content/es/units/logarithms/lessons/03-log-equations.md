---
title: "Resolver ecuaciones exponenciales y logarítmicas"
summary: Resuelve ecuaciones con exponentes o logaritmos desconocidos igualando bases, cambiando a forma exponencial y sustituyendo, y luego descarta las soluciones que no funcionan.
minutes: 15
---

Resuelve $\log_2 x + \log_2(x - 2) = 3$. La regla del producto junta el lado izquierdo en $\log_2(x(x - 2))$, así que $x(x - 2) = 8$. Esa ecuación cuadrática tiene dos soluciones, 4 y $-2$. Pero solo una es real para el problema. Sustituye $-2$ y necesitarías $\log_2(-2)$, que no existe. Resolver ecuaciones con logaritmos significa usar las reglas y luego revisar cada respuesta.

> **La gran idea:** Para resolver una ecuación con incógnitas en los exponentes o dentro de logaritmos, reescríbela para que ambos lados usen la misma base, o cambia entre forma logarítmica y forma exponencial. Cuando un logaritmo o una potencia aparece más de una vez, sustitúyelo por una sola letra. Luego revisa cada solución en la ecuación original, porque lo que va dentro de un logaritmo debe ser positivo.

## Por qué funciona igualar bases

Si $2^a = 2^b$, entonces $a = b$, porque cada potencia de 2 es un número distinto. Lo mismo pasa con los logaritmos: si $\log_b M = \log_b N$, entonces $M = N$. Así que, una vez que ambos lados están en la misma base, puedes quitar la base y comparar lo que queda.

Cuando los dos lados no pueden compartir base, los logaritmos hacen el trabajo. Sacar el logaritmo de ambos lados siempre está permitido, siempre que ambos lados sean positivos, y la regla de la potencia baja la incógnita del exponente. Eso convierte una ecuación exponencial en una ecuación lineal o cuadrática común.

## Ejemplo 1: Iguala las bases

Resuelve $4^x = 8^{x - 1}$.

**Escribe ambos lados como potencias de 2:** $4^x = 2^{2x}$ y $8^{x - 1} = 2^{3(x - 1)}$.

**Compara exponentes:** $2x = 3x - 3$, así que $x = 3$.

**Comprueba:** $4^3 = 64$ y $8^2 = 64$.

Resuelve $9^x = 27$.

<details class="check"><summary>Ver la respuesta</summary>

Escribe ambos como potencias de 3: $3^{2x} = 3^3$, así que $2x = 3$ y $x = \frac{3}{2}$.

</details>

## Ejemplo 2: Cuando las bases no coinciden

Resuelve $3^x = 20$.

**Saca un logaritmo de ambos lados.** Ninguna potencia de 3 es exactamente 20, así que la respuesta es un logaritmo:

$$x = \log_3 20$$

Esa es una respuesta final correcta. Para estimarla, fíjate que $3^2 = 9$ y $3^3 = 27$, así que $x$ está entre 2 y 3, más cerca de 3.

![Una curva exponencial que cruza la recta horizontal y = 20, con el punto de cruce marcado.](/diagrams/logarithms/when-does-it-reach)

## Ejemplo 3: Cambia a forma exponencial

Resuelve $\log_5(2x + 1) = 2$.

**Convierte:** $\log_5(2x + 1) = 2$ significa $5^2 = 2x + 1$.

**Resuelve:** $2x + 1 = 25$, así que $x = 12$.

**Comprueba:** $\log_5 25 = 2$. Lo de adentro, 25, es positivo, así que la respuesta funciona.

## Ejemplo 4: Combina y luego revisa

Resuelve $\log_2 x + \log_2(x - 2) = 3$.

**Combina:** $\log_2\big(x(x - 2)\big) = 3$, así que $x(x - 2) = 2^3 = 8$.

**Resuelve la cuadrática:** $x^2 - 2x - 8 = 0$ se factoriza como $(x - 4)(x + 2) = 0$, así que $x = 4$ o $x = -2$.

**Revisa las dos.** Con $x = 4$: $\log_2 4 + \log_2 2 = 2 + 1 = 3$. Funciona. Con $x = -2$, la ecuación original necesita $\log_2(-2)$, que no existe. Así que la única solución es $x = 4$.

La regla del producto solo vale cuando los dos logaritmos existen. Combinarlos puede agregar sin avisar una solución falsa, y por eso importa revisar.

## Ejemplo 5: Sustituye un logaritmo que se repite

Resuelve $(\log_3 x)^2 - 3\log_3 x + 2 = 0$.

**Sea $u = \log_3 x$.** La ecuación queda $u^2 - 3u + 2 = 0$, que se factoriza como $(u - 1)(u - 2) = 0$.

**Deshaz la sustitución.** $\log_3 x = 1$ da $x = 3$, y $\log_3 x = 2$ da $x = 9$. Las dos son positivas, así que ambas funcionan.

El mismo truco sirve con exponentes: en $4^x - 5 \cdot 2^x + 4 = 0$, sea $u = 2^x$, porque $4^x = u^2$.

<section data-box="deeper">

## Para ir más a fondo

A veces la incógnita está en la base y en el exponente. Sacar un logaritmo de ambos lados la baja.

**Uno más difícil:** Resuelve $x^{\log_2 x} = 16$ para $x$ positivo, y encuentra el producto de las soluciones.

**Saca $\log_2$ de ambos lados.** La regla de la potencia da

$$\log_2 x \cdot \log_2 x = \log_2 16 = 4$$

Así que $(\log_2 x)^2 = 4$, lo que significa $\log_2 x = 2$ o $\log_2 x = -2$.

**Deshaz el logaritmo:** $x = 4$ o $x = \frac{1}{4}$. Las dos son positivas. Su producto es 1.

**Por qué el producto es 1:** los dos valores de $\log_2 x$ son opuestos, y logaritmos opuestos corresponden a números recíprocos. Los concursos muchas veces piden un producto o una suma de soluciones justo porque una respuesta limpia como esta se esconde detrás de un trabajo enredado.

Inténtalo: resuelve $x^{\log_3 x} = 81$ y encuentra el producto de las soluciones.

<details class="check"><summary>Ver la respuesta</summary>

$(\log_3 x)^2 = 4$, así que $\log_3 x = \pm 2$ y $x = 9$ o $\frac{1}{9}$. El producto es 1.

</details>

</section>

<section data-box="challenge">

## Problema de reto

Resuelve $2^x + 2^{x + 1} + 2^{x + 2} = 112$.

<details class="check"><summary>Ver una pista</summary>

Saca $2^x$ como factor común.

</details>

<details class="check"><summary>Ver la solución</summary>

Factoriza: $2^x(1 + 2 + 4) = 7 \times 2^x = 112$, así que $2^x = 16$ y $x = 4$.

**Respuesta:** 4

</details>

</section>

<section data-box="traps">

## Trampas comunes

**No revisar.** Combinar logaritmos o elevar al cuadrado puede crear soluciones que dejan cero o un negativo dentro de un logaritmo. Sustituye siempre cada respuesta en la ecuación original.

**Quitar el logaritmo demasiado pronto.** $\log_2 x + \log_2 3 = 5$ no significa $x + 3 = 5$. Combina primero para obtener $\log_2(3x) = 5$, así que $3x = 32$.

**Dividir entre un logaritmo que podría ser cero.** En $(\log x)^2 = 2\log x$, dividir entre $\log x$ pierde la solución $\log x = 0$, que es $x = 1$. Mejor factoriza.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** una incógnita en un exponente, dentro de un logaritmo o en la base de un logaritmo.

**Elige el movimiento:** la misma base en ambos lados significa comparar exponentes. Un solo logaritmo igual a un número significa reescribir como potencia. Un logaritmo o una potencia que se repite significa sustituir.

**Responde la pregunta real.** Los concursos muchas veces piden la suma o el producto de todas las soluciones. Encuéntralas todas, tacha las falsas y luego combínalas.

**Tiempo:** de dos a tres minutos, incluida la revisión.

**Usa las opciones.** Si las opciones son números, sustituir una o dos en la ecuación original es una forma rápida de confirmar tu solución, y descarta automáticamente las soluciones falsas.

</section>

<section data-box="connections">

## Conexiones

Esto usa [las reglas de los logaritmos](/es/pathway/logarithms/02-log-rules/) y [resolver cuadráticas](/pathway/algebra-toolkit/03-quadratics-and-vieta/) (en inglés). Las fórmulas de Vieta dan la suma o el producto de los valores de $u$ sin encontrarlos, lo que acelera problemas como el Ejemplo 5.

</section>

<section data-box="summary">

## Recuerda esto

- Misma base en ambos lados: compara los exponentes.
- $\log_b(\text{algo}) = k$ significa $\text{algo} = b^k$.
- Logaritmos o potencias que se repiten: sustituye $u$.
- Incógnita en la base y en el exponente: saca un logaritmo de ambos lados.
- Revisa cada solución: lo de adentro de un logaritmo debe ser positivo.

</section>
