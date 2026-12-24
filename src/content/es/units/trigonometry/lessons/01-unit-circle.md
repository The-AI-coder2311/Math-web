---
title: "Seno y coseno en el círculo unitario"
summary: Define el seno y el coseno como coordenadas en un círculo de radio 1, encuentra valores exactos de ángulos especiales en cada cuadrante y usa la identidad pitagórica.
minutes: 15
---

En un triángulo rectángulo, el seno es "cateto opuesto entre hipotenusa". Pero ¿cuál es el seno de $150°$? Ningún triángulo rectángulo tiene un ángulo de $150°$. Para darle seno y coseno a cualquier ángulo, los matemáticos pasaron de los triángulos a un círculo. Las definiciones con triángulos siguen funcionando, y ahora funcionan para cualquier ángulo.

> **La gran idea:** Dibuja un círculo de radio 1 con centro en el origen. Empieza en $(1, 0)$ y gira en sentido contrario a las manecillas del reloj un ángulo $\theta$. El punto al que llegas es $(\cos \theta, \sin \theta)$. Como ese punto está en el círculo, $\cos^2 \theta + \sin^2 \theta = 1$ para cualquier ángulo.

## Por qué el círculo coincide con el triángulo

Para un ángulo entre $0°$ y $90°$, baja una línea desde el punto del círculo hasta el eje $x$. Eso forma un triángulo rectángulo con hipotenusa 1 (el radio), un cateto horizontal de longitud $x$ y un cateto vertical de longitud $y$. En ese triángulo, $\cos\theta = \frac{\text{adyacente}}{\text{hipotenusa}} = \frac{x}{1} = x$, y $\sin\theta = \frac{y}{1} = y$. Así que, para estos ángulos, el círculo da las mismas respuestas que las razones del triángulo.

Para ángulos más grandes, el círculo sigue. Las coordenadas pueden ser negativas, y así es como el coseno y el seno se vuelven negativos. Además, $\tan\theta = \frac{\sin\theta}{\cos\theta}$, la pendiente de la recta del origen al punto.

El Teorema de Pitágoras en ese triángulo, $x^2 + y^2 = 1$, se vuelve la **identidad pitagórica**:

$$\sin^2\theta + \cos^2\theta = 1$$

Aquí $\sin^2\theta$ significa $(\sin\theta)^2$.

## Los ángulos especiales

Dos triángulos rectángulos dan valores exactos. La mitad de un cuadrado da el triángulo de $45°$ con catetos $\frac{\sqrt{2}}{2}$ e hipotenusa 1. La mitad de un triángulo equilátero da el triángulo de $30°$-$60°$ con catetos $\frac{1}{2}$ y $\frac{\sqrt{3}}{2}$.

| Ángulo | $\sin$ | $\cos$ | $\tan$ |
|---|---|---|---|
| $0°$ | $0$ | $1$ | $0$ |
| $30°$ | $\frac{1}{2}$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{3}}{3}$ |
| $45°$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{2}}{2}$ | $1$ |
| $60°$ | $\frac{\sqrt{3}}{2}$ | $\frac{1}{2}$ | $\sqrt{3}$ |
| $90°$ | $1$ | $0$ | no existe |

**Un truco para recordar:** los senos de $0°, 30°, 45°, 60°, 90°$ son $\frac{\sqrt{0}}{2}, \frac{\sqrt{1}}{2}, \frac{\sqrt{2}}{2}, \frac{\sqrt{3}}{2}, \frac{\sqrt{4}}{2}$. Los cosenos son la misma lista al revés.

## Ejemplo 1: Ángulos mayores que 90°

Encuentra $\sin 150°$ y $\cos 150°$.

**Busca el ángulo de referencia.** A $150°$ le faltan $30°$ para llegar a $180°$. Así que el punto es el reflejo, respecto al eje $y$, del punto de $30°$.

**Refleja las coordenadas.** El punto de $30°$ es $\left(\frac{\sqrt{3}}{2}, \frac{1}{2}\right)$. Reflejar cambia el signo de $x$:

$$\cos 150° = -\frac{\sqrt{3}}{2} \qquad \sin 150° = \frac{1}{2}$$

**La regla de signos:** en el segundo cuadrante (de $90°$ a $180°$), $x$ es negativa y $y$ es positiva. Así que ahí el seno es positivo y el coseno negativo.

¿Cuánto es $\cos 120°$?

<details class="check"><summary>Ver la respuesta</summary>

El ángulo de referencia es $60°$, y el coseno es negativo en el segundo cuadrante, así que $\cos 120° = -\frac{1}{2}$.

</details>

![Un círculo de radio 1 con un radio que gira, y el coseno y el seno dibujados como longitudes.](/diagrams/trigonometry/unit-circle)

## Ejemplo 2: Los cuatro cuadrantes

Encuentra $\sin 225°$ y $\cos 300°$.

**$225°$** está $45°$ después de $180°$, en el tercer cuadrante, donde las dos coordenadas son negativas. Así que $\sin 225° = -\frac{\sqrt{2}}{2}$.

**$300°$** está $60°$ antes de $360°$, en el cuarto cuadrante, donde $x$ es positiva y $y$ negativa. Así que $\cos 300° = \frac{1}{2}$.

**Resumen de signos:** el seno es positivo en los cuadrantes I y II, el coseno en I y IV, y la tangente en I y III.

## Ejemplo 3: De un valor a los demás

Un ángulo $\theta$ está entre $90°$ y $180°$, y $\sin\theta = \frac{3}{5}$. Encuentra $\cos\theta$ y $\tan\theta$.

**Usa la identidad:** $\cos^2\theta = 1 - \frac{9}{25} = \frac{16}{25}$, así que $\cos\theta = \pm\frac{4}{5}$.

**Elige el signo.** En el segundo cuadrante el coseno es negativo, así que $\cos\theta = -\frac{4}{5}$.

**Divide:** $\tan\theta = \frac{3/5}{-4/5} = -\frac{3}{4}$.

Es el triángulo 3-4-5 colocado en el segundo cuadrante.

## Ejemplo 4: Área con seno

Un triángulo tiene lados 6 y 10 con un ángulo de $30°$ entre ellos. Encuentra su área.

**Usa altura = lado × seno.** Toma el lado de longitud 10 como base. La altura desde el extremo del lado de longitud 6 es $6\sin 30° = 3$.

**Área:** $\frac{1}{2} \times 10 \times 3 = 15$.

**La fórmula:** para lados $a$ y $b$ con ángulo $C$ entre ellos, el área es $\frac{1}{2}ab\sin C$. También funciona con ángulos obtusos, porque $\sin 150° = \sin 30°$.

<section data-box="deeper">

## Para ir más a fondo

El seno y el coseno se intercambian cuando cambias un ángulo por su **complemento**: $\sin(90° - \theta) = \cos\theta$. De ahí viene el nombre: el coseno es el "seno del complemento".

**Uno más difícil:** Encuentra $\sin^2 1° + \sin^2 2° + \sin^2 3° + \cdots + \sin^2 89°$.

**Junta los términos en parejas.** Junta $1°$ con $89°$, $2°$ con $88°$, etcétera. Cada pareja es $\sin^2\theta + \sin^2(90° - \theta) = \sin^2\theta + \cos^2\theta = 1$.

**Cuenta.** Los ángulos de $1°$ a $44°$ se juntan con los de $89°$ a $46°$, formando 44 parejas que suman 1 cada una. El término del centro es $\sin^2 45° = \frac{1}{2}$.

**Total:** $44 + \frac{1}{2} = \frac{89}{2}$.

Inténtalo: encuentra $\cos^2 10° + \cos^2 20° + \cdots + \cos^2 80°$.

<details class="check"><summary>Ver la respuesta</summary>

Junta $10°$ con $80°$, $20°$ con $70°$, etcétera: 4 parejas, cada una suma 1. El total es 4.

</details>

</section>

<section data-box="challenge">

## Problema de reto

Un ángulo agudo $\theta$ cumple $\sin\theta + \cos\theta = \frac{7}{5}$. Encuentra $\tan\theta + \frac{1}{\tan\theta}$.

<details class="check"><summary>Ver una pista</summary>

$\tan\theta + \frac{1}{\tan\theta} = \frac{\sin^2\theta + \cos^2\theta}{\sin\theta\cos\theta}$.

</details>

<details class="check"><summary>Ver la solución</summary>

Eleva al cuadrado la ecuación: $1 + 2\sin\theta\cos\theta = \frac{49}{25}$, así que $\sin\theta\cos\theta = \frac{12}{25}$.

Entonces $\tan\theta + \frac{1}{\tan\theta} = \frac{\sin^2\theta + \cos^2\theta}{\sin\theta\cos\theta} = \frac{1}{12/25} = \frac{25}{12}$. (El ángulo sale de un triángulo 3-4-5.)

**Respuesta:** $\frac{25}{12}$

</details>

</section>

<section data-box="traps">

## Trampas comunes

**Olvidar el signo.** La identidad da $\cos\theta = \pm\frac{4}{5}$. El cuadrante decide cuál. Revisa siempre dónde está el ángulo.

**Confundir $30°$ y $60°$.** $\sin 30° = \frac{1}{2}$, el lado corto. Si dudas, dibuja el triángulo: el lado opuesto al ángulo más pequeño es el más corto.

**Leer $\sin^2\theta$ como $\sin(\theta^2)$.** Significa el cuadrado de $\sin\theta$.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** ángulos como $30°$, $45°$, $60°$ y sus parientes, o un triángulo con dos lados y el ángulo entre ellos.

**Trabaja con el ángulo de referencia.** Busca el ángulo agudo con el eje $x$, consulta su valor y ponle el signo del cuadrante.

**Tiempo:** menos de un minuto por valor una vez que memorizas la tabla. Los problemas de concurso casi nunca necesitan calculadora: si necesitas $\sin 37°$, busca mejor un triángulo 3-4-5 escondido.

</section>

<section data-box="connections">

## Conexiones

Esto se basa en los [triángulos rectángulos](/es/pathway/basic-geometry/05-right-triangles/), en [el Teorema de Pitágoras](/pathway/triangles/02-pythagoras-why/) y en [el plano cartesiano](/pathway/coordinate-geometry/02-distance-midpoints-circles/) (en inglés). Después, las [identidades trigonométricas](/es/pathway/trigonometry/02-identities/) juntan y separan ángulos.

</section>

<section data-box="summary">

## Recuerda esto

- El punto en el ángulo $\theta$ del círculo unitario es $(\cos\theta, \sin\theta)$.
- $\sin^2\theta + \cos^2\theta = 1$.
- Los valores especiales salen de los triángulos de $45°$ y de $30°$-$60°$.
- Signos: seno positivo en I y II, coseno en I y IV.
- Área $= \frac{1}{2}ab\sin C$.

</section>
