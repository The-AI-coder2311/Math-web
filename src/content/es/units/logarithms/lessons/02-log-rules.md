---
title: "Las reglas de los logaritmos"
summary: Combina, separa y cambia la base de los logaritmos con las reglas del producto, el cociente, la potencia y el cambio de base, y haz colapsar cadenas largas de logaritmos.
minutes: 14
---

¿Cuánto es $\log_6 4 + \log_6 9$? Ninguno de los dos logaritmos es un número bonito. Pero súmalos y la respuesta es exactamente 2. La razón es que los logaritmos convierten la multiplicación en suma, que es justo para lo que se inventaron. Antes de las calculadoras, la gente multiplicaba números enormes buscando sus logaritmos, sumándolos y convirtiendo de regreso.

> **La gran idea:** Como un logaritmo es un exponente, las reglas de los exponentes se vuelven reglas de logaritmos. El logaritmo de un producto es la suma de los logaritmos. El logaritmo de un cociente es la resta. El logaritmo de una potencia es la potencia por el logaritmo. Y cualquier logaritmo se puede reescribir en cualquier base: $\log_b x = \frac{\log x}{\log b}$.

## Por qué funcionan las reglas

Sea $\log_b M = m$ y $\log_b N = n$, así que $M = b^m$ y $N = b^n$. Entonces

$$MN = b^m \cdot b^n = b^{m + n}$$

así que $\log_b(MN) = m + n = \log_b M + \log_b N$. La regla del cociente sale de $\frac{b^m}{b^n} = b^{m - n}$, y la de la potencia de $(b^m)^k = b^{mk}$.

El cambio de base sale de la misma idea. Sea $y = \log_b M$, así que $b^y = M$. Saca el logaritmo base $c$ de ambos lados y usa la regla de la potencia: $y \log_c b = \log_c M$. Divide entre $\log_c b$ y queda $y = \frac{\log_c M}{\log_c b}$. Así que cualquier base se puede cambiar por cualquier otra, y en la práctica escoges la base que deje los números más bonitos.

Aquí están las cuatro reglas juntas:

| Regla | En símbolos |
|---|---|
| Producto | $\log_b(MN) = \log_b M + \log_b N$ |
| Cociente | $\log_b \frac{M}{N} = \log_b M - \log_b N$ |
| Potencia | $\log_b(M^k) = k \log_b M$ |
| Cambio de base | $\log_b M = \frac{\log_c M}{\log_c b}$ para cualquier base $c$ |

## Ejemplo 1: Combina primero, luego evalúa

Encuentra $\log_6 4 + \log_6 9$.

**Usa la regla del producto:** $\log_6 4 + \log_6 9 = \log_6 36$.

**Evalúa:** $6^2 = 36$, así que la respuesta es 2.

**El hábito:** cuando varios logaritmos se ven feos, combínalos. Cuando uno solo se ve feo, intenta separarlo. Los dos movimientos son la misma regla leída en sentidos opuestos, así que practica verla de las dos maneras: $\log_6 36$ se puede separar en $\log_6 4 + \log_6 9$, y esa suma se puede volver a juntar en $\log_6 36$.

Encuentra $\log_3 54 - \log_3 2$.

<details class="check"><summary>Ver la respuesta</summary>

La regla del cociente da $\log_3 \frac{54}{2} = \log_3 27 = 3$.

</details>

![Dos barras cuyas longitudes son los logaritmos de dos números, una tras otra, encima de una barra para el logaritmo de su producto.](/diagrams/logarithms/slide-rule)

## Ejemplo 2: Baja la potencia

Encuentra $\log_2 \left(8^5\right)$.

**Regla de la potencia:** $\log_2 (8^5) = 5 \log_2 8 = 5 \times 3 = 15$.

**Comprueba de otra forma:** $8^5 = (2^3)^5 = 2^{15}$, y $\log_2 2^{15} = 15$.

La regla de la potencia también funciona con fracciones y negativos. Como una raíz cuadrada es la potencia $\frac{1}{2}$, $\log_2 \sqrt{8} = \frac{1}{2} \times 3 = \frac{3}{2}$. Y como $\frac{1}{x}$ es $x^{-1}$, el logaritmo de un recíproco es el opuesto del logaritmo: $\log_2 \frac{1}{8} = -3$.

## Ejemplo 3: Cambio de base

Encuentra $\log_8 32$.

**Cambia a base 2,** porque los dos números son potencias de 2:

$$\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3}$$

**Un caso especial útil:** intercambiar la base y el número voltea el logaritmo, porque $\log_b a = \frac{\log a}{\log b}$ y $\log_a b = \frac{\log b}{\log a}$. Así que $\log_b a \times \log_a b = 1$.

## Ejemplo 4: Una cadena que colapsa

Encuentra $\log_2 3 \times \log_3 4 \times \log_4 5 \times \log_5 6 \times \log_6 7 \times \log_7 8$.

**Escribe cada logaritmo como fracción de logaritmos base 10:**

$$\frac{\log 3}{\log 2} \times \frac{\log 4}{\log 3} \times \frac{\log 5}{\log 4} \times \frac{\log 6}{\log 5} \times \frac{\log 7}{\log 6} \times \frac{\log 8}{\log 7}$$

**Cancela.** Cada numerador se cancela con el siguiente denominador, y queda $\frac{\log 8}{\log 2} = \log_2 8 = 3$.

Una cadena así, donde el número de cada logaritmo es la base del siguiente, siempre colapsa a la primera base y el último número. No importa qué tan larga sea. Una cadena desde $\log_2 3$ hasta $\log_{1023} 1024$ colapsa a $\log_2 1024 = 10$, aunque tenga más de mil factores.

## Ejemplo 5: Una suma que se cancela en cadena

Encuentra $\log_2 \frac{2}{1} + \log_2 \frac{3}{2} + \log_2 \frac{4}{3} + \dots + \log_2 \frac{64}{63}$.

**Combina con la regla del producto.** La suma es el logaritmo del producto $\frac{2}{1} \times \frac{3}{2} \times \cdots \times \frac{64}{63}$.

**Cancela.** Cada numerador se cancela con el siguiente denominador, y queda $\frac{64}{1} = 64$. Así que la respuesta es $\log_2 64 = 6$.

<section data-box="deeper">

## Para ir más a fondo

Las reglas te dejan expresar un logaritmo en términos de otros, y así los concursos ponen a prueba si de verdad entiendes.

**Uno más difícil:** Si $\log 2 = a$ y $\log 3 = b$, escribe $\log_6 72$ en términos de $a$ y $b$.

**Factoriza los números.** $72 = 2^3 \times 3^2$ y $6 = 2 \times 3$.

**Cambia a base 10 y separa:**

$$\log_6 72 = \frac{\log 72}{\log 6} = \frac{3\log 2 + 2\log 3}{\log 2 + \log 3} = \frac{3a + 2b}{a + b}$$

**Revisa que tenga sentido:** $72$ es un poco más que $6^2 = 36$, así que el logaritmo debe ser un poco más que 2. Con $a \approx 0.301$ y $b \approx 0.477$, la fracción es más o menos $\frac{1.857}{0.778} \approx 2.39$.

Inténtalo: con las mismas $a$ y $b$, escribe $\log 1.5$ en términos de $a$ y $b$.

<details class="check"><summary>Ver la respuesta</summary>

$1.5 = \frac{3}{2}$, así que $\log 1.5 = \log 3 - \log 2 = b - a$.

</details>

</section>

<section data-box="challenge">

## Problema de reto

Encuentra $\left(\log_2 5 + \log_4 25\right) \cdot \log_5 2$.

<details class="check"><summary>Ver una pista</summary>

Demuestra que $\log_4 25 = \log_2 5$.

</details>

<details class="check"><summary>Ver la solución</summary>

Cambia de base: $\log_4 25 = \frac{\log 25}{\log 4} = \frac{2\log 5}{2\log 2} = \log_2 5$. Así que el primer factor es $2\log_2 5$.

Entonces $2\log_2 5 \times \log_5 2 = 2 \times 1 = 2$, porque intercambiar base y número voltea el logaritmo.

**Respuesta:** 2

</details>

</section>

<section data-box="traps">

## Trampas comunes

**El logaritmo de una suma.** $\log(M + N)$ no es $\log M + \log N$. La regla del producto es sobre $\log(MN)$. No hay ninguna regla que separe el logaritmo de una suma.

**Dividir logaritmos.** $\frac{\log M}{\log N}$ no es $\log \frac{M}{N}$. Lo primero es un cambio de base, $\log_N M$. Lo segundo es una resta.

**Potencias fuera del logaritmo.** $(\log x)^2$ no es $2 \log x$. Por ejemplo, con $x = 100$ lo primero es $2^2 = 4$ y lo segundo es $2 \times 2 = 4$ por suerte, pero con $x = 1000$ son 9 y 6. La regla de la potencia solo mueve un exponente que está dentro del logaritmo, como en $\log(x^2)$.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** varios logaritmos sumados, restados o multiplicados, o logaritmos con bases distintas.

**Elige una dirección:** combina muchos logaritmos en uno, o separa uno en piezas que conoces. Con bases distintas, cambia todo a una base común como 2, 3 o 10.

**Tiempo:** uno o dos minutos. Las cadenas y sumas largas casi siempre se cancelan, así que busca el patrón antes de calcular.

**Revisa con un valor aproximado.** Si tu respuesta simplificada es un número bonito como 2, estima la expresión original con $\log 2 \approx 0.3$ y $\log 3 \approx 0.48$. Una estimación rápida atrapa casi todos los errores de signo o de fracciones volteadas.

</section>

<section data-box="connections">

## Conexiones

Esto usa [lo que pregunta un logaritmo](/es/pathway/logarithms/01-what-is-a-log/) y la idea de [cancelación en cadena](/pathway/algebra-toolkit/04-add-one-and-telescoping/) del Nivel 3 (en inglés). Después, [resolver ecuaciones con logaritmos](/es/pathway/logarithms/03-log-equations/) pone estas reglas a trabajar.

</section>

<section data-box="summary">

## Recuerda esto

- $\log(MN) = \log M + \log N$ y $\log \frac{M}{N} = \log M - \log N$.
- $\log(M^k) = k \log M$.
- $\log_b M = \frac{\log M}{\log b}$, y $\log_b a \times \log_a b = 1$.
- Las cadenas $\log_a b \times \log_b c \times \cdots$ colapsan a la primera base y el último número.
- No hay regla para $\log(M + N)$.

</section>
