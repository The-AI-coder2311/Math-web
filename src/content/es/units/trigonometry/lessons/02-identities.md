---
title: "Identidades trigonométricas: juntar y separar ángulos"
summary: Usa las fórmulas de suma de ángulos y del ángulo doble para encontrar valores exactos como el coseno de 75 grados, y convierte expresiones trigonométricas enredadas en números sencillos.
minutes: 15
---

Conoces $\sin 30°$ y $\sin 45°$ exactamente. ¿Y $\sin 75°$? No está en la tabla. Pero $75° = 30° + 45°$, y hay una fórmula para el seno de una suma. Así que cualquier ángulo que puedas armar con $30°$ y $45°$ tiene un valor exacto, y a los concursos les encanta pedirlos. Las mismas fórmulas explican por qué tantas expresiones trigonométricas que se ven enredadas resultan ser un número sencillo: son sumas, restas o dobles escondidos de ángulos que ya conoces.

> **La gran idea:** Las fórmulas de suma separan un ángulo en piezas conocidas: $\sin(A + B) = \sin A\cos B + \cos A\sin B$ y $\cos(A + B) = \cos A\cos B - \sin A\sin B$. Con $A = B$ salen las fórmulas del ángulo doble $\sin 2A = 2\sin A\cos A$ y $\cos 2A = \cos^2 A - \sin^2 A$. Junto con $\sin^2 + \cos^2 = 1$, simplifican casi toda la trigonometría de concurso.

## Por qué es cierta la fórmula de la suma

Las áreas dan una prueba corta cuando $A$ y $B$ son agudos. Dibuja un triángulo y baja la altura $h$ desde el vértice de arriba, que divide el ángulo de arriba en $A$ a la izquierda y $B$ a la derecha. Llama $p$ (izquierdo) y $q$ (derecho) a los dos lados que se juntan arriba.

**El triángulo completo.** Su área es $\frac{1}{2}pq\sin(A + B)$, usando la fórmula de área $\frac{1}{2}ab\sin C$ de la lección anterior.

**Las dos piezas.** La pieza izquierda es un triángulo rectángulo con hipotenusa $p$, así que su base es $p\sin A$ y la altura es $h = p\cos A$. La pieza derecha tiene base $q\sin B$ y la misma altura, $h = q\cos B$. Usando una forma distinta de $h$ en cada pieza:

$$\text{izquierda} = \frac{1}{2}(p\sin A)(q\cos B) \qquad \text{derecha} = \frac{1}{2}(q\sin B)(p\cos A)$$

**Suma y compara.** Las piezas forman el triángulo completo, así que

$$\frac{1}{2}pq\sin(A + B) = \frac{1}{2}pq(\sin A\cos B + \cos A\sin B)$$

Divide ambos lados entre $\frac{1}{2}pq$ y aparece la fórmula del seno. Una prueba rápida con un caso conocido: $A = 30°$ y $B = 60°$ dan $\frac{1}{2} \cdot \frac{1}{2} + \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{3}}{2} = \frac{1}{4} + \frac{3}{4} = 1$, que es $\sin 90°$.

Para restas, cambia $B$ por $-B$, usando $\sin(-B) = -\sin B$ y $\cos(-B) = \cos B$. En el círculo unitario, girar $-B$ significa girar en el sentido de las manecillas del reloj, lo que refleja el punto respecto al eje $x$: la coordenada $x$ se queda igual y la $y$ cambia de signo. Por eso el coseno ignora el signo menos y el seno no.

La fórmula del coseno tiene una prueba parecida, y también se puede sacar de la del seno usando $\cos\theta = \sin(90° - \theta)$. En la práctica, lo más importante es recordar los signos: el seno de una suma conserva el signo más, mientras que el coseno de una suma cambia a menos.

![Un triángulo rectángulo con hipotenusa 1, encima de una barra dividida en coseno al cuadrado y seno al cuadrado.](/diagrams/trigonometry/squares-add-to-one)

## Ejemplo 1: Un producto que es la mitad de un ángulo doble

Encuentra $\sin 15°\cos 15°$.

**Reconoce el ángulo doble.** $\sin 2A = 2\sin A\cos A$, así que $\sin A\cos A = \frac{1}{2}\sin 2A$.

$$\sin 15°\cos 15° = \frac{1}{2}\sin 30° = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$$

Ninguno de los dos factores es bonito, pero su producto sí.

## Ejemplo 2: Un valor exacto con una suma

Encuentra $\cos 75°$.

**Separa el ángulo:** $75° = 45° + 30°$.

$$\cos 75° = \cos 45°\cos 30° - \sin 45°\sin 30° = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} - \sqrt{2}}{4}$$

**Revisa el tamaño:** $\sqrt{6} \approx 2.449$ y $\sqrt{2} \approx 1.414$, así que esto es más o menos $0.259$. Como $75°$ está cerca de $90°$, un coseno pequeño tiene sentido.

¿Cuánto es $\sin 75°$?

<details class="check"><summary>Ver la respuesta</summary>

$\sin 75° = \sin 45°\cos 30° + \cos 45°\sin 30° = \frac{\sqrt{6} + \sqrt{2}}{4}$, más o menos $0.966$.

</details>

## Ejemplo 3: Elevar una suma al cuadrado

Si $\sin x + \cos x = \frac{1}{2}$, encuentra $\sin x\cos x$.

**Eleva ambos lados al cuadrado:**

$$\sin^2 x + 2\sin x\cos x + \cos^2 x = \frac{1}{4}$$

**Usa la identidad.** $\sin^2 x + \cos^2 x = 1$, así que $1 + 2\sin x\cos x = \frac{1}{4}$, y

$$\sin x\cos x = \frac{1}{2}\left(\frac{1}{4} - 1\right) = -\frac{3}{8}$$

Nunca necesitaste $x$. Elevar al cuadrado una suma de seno y coseno es uno de los movimientos más comunes en los concursos.

## Ejemplo 4: Tres formas de cos 2A

La fórmula del ángulo doble para el coseno tiene tres formas, porque $\sin^2 A$ y $\cos^2 A$ se pueden intercambiar con la identidad:

$$\cos 2A = \cos^2 A - \sin^2 A = 1 - 2\sin^2 A = 2\cos^2 A - 1$$

**Usa la que coincida con lo que sabes.** Si $\sin A = \frac{1}{3}$, entonces $\cos 2A = 1 - 2 \times \frac{1}{9} = \frac{7}{9}$. No hace falta encontrar $\cos A$.

## Ejemplo 5: Sumar dos ángulos con tangentes

Dos ángulos $A$ y $B$ son agudos, con $\tan A = \frac{1}{2}$ y $\tan B = \frac{1}{3}$. Encuentra $A + B$.

**Arma la fórmula de la tangente.** Divide la fórmula del seno entre la del coseno, y luego divide el numerador y el denominador entre $\cos A\cos B$:

$$\tan(A + B) = \frac{\sin A\cos B + \cos A\sin B}{\cos A\cos B - \sin A\sin B} = \frac{\tan A + \tan B}{1 - \tan A\tan B}$$

**Sustituye:**

$$\tan(A + B) = \frac{\frac{1}{2} + \frac{1}{3}}{1 - \frac{1}{6}} = \frac{5/6}{5/6} = 1$$

**Encuentra el ángulo.** Los dos ángulos son agudos, así que $A + B$ está entre $0°$ y $180°$, y el único ángulo ahí con tangente 1 es $45°$. Así que $A + B = 45°$.

**Una imagen del mismo hecho:** en papel cuadriculado, las rectas del origen a $(2, 1)$ y a $(3, 1)$ forman los ángulos $A$ y $B$ con el eje $x$. Poner un ángulo encima del otro cae exactamente en la diagonal $y = x$. Los problemas de concurso esconden este hecho en cuadrículas sorprendentemente seguido.

<section data-box="deeper">

## Para ir más a fondo

Un producto de cosenos cuyos ángulos se duplican puede colapsar usando varias veces $\sin 2A = 2\sin A\cos A$.

**Uno más difícil:** Encuentra $\cos 20°\cos 40°\cos 80°$.

**Multiplica por $\sin 20°$** para iniciar una cadena. Llama $P$ al producto:

$$\sin 20° \cdot P = \sin 20°\cos 20°\cos 40°\cos 80°$$

**Colapsa paso a paso.** $\sin 20°\cos 20° = \frac{1}{2}\sin 40°$. Luego $\frac{1}{2}\sin 40°\cos 40° = \frac{1}{4}\sin 80°$. Luego $\frac{1}{4}\sin 80°\cos 80° = \frac{1}{8}\sin 160°$.

**Termina.** $\sin 160° = \sin 20°$, así que $\sin 20° \cdot P = \frac{1}{8}\sin 20°$, y $P = \frac{1}{8}$.

Inténtalo: encuentra $\cos 36°\cos 72°$. (Pista: $\sin 144° = \sin 36°$.)

<details class="check"><summary>Ver la respuesta</summary>

Multiplica por $\sin 36°$: $\sin 36°\cos 36°\cos 72° = \frac{1}{2}\sin 72°\cos 72° = \frac{1}{4}\sin 144° = \frac{1}{4}\sin 36°$. Así que el producto es $\frac{1}{4}$.

</details>

</section>

<section data-box="challenge">

## Problema de reto

Encuentra el valor exacto de $\tan 15°$.

<details class="check"><summary>Ver una pista</summary>

$15° = 45° - 30°$.

</details>

<details class="check"><summary>Ver la solución</summary>

Usa la fórmula de la tangente de una resta:

$$\tan 15° = \frac{\tan 45° - \tan 30°}{1 + \tan 45° \tan 30°} = \frac{1 - \frac{1}{\sqrt{3}}}{1 + \frac{1}{\sqrt{3}}} = \frac{\sqrt{3} - 1}{\sqrt{3} + 1}$$

Multiplica numerador y denominador por $\sqrt{3} - 1$: $\frac{(\sqrt{3} - 1)^2}{2} = \frac{4 - 2\sqrt{3}}{2} = 2 - \sqrt{3}$, más o menos 0.268.

**Respuesta:** $2 - \sqrt{3}$

</details>

</section>

<section data-box="traps">

## Trampas comunes

**Separar como si fuera multiplicación.** $\sin(A + B)$ no es $\sin A + \sin B$. Pruébalo: $\sin 90° = 1$, pero $\sin 45° + \sin 45° \approx 1.41$.

**El signo menos del coseno.** $\cos(A + B)$ lleva menos: $\cos A\cos B - \sin A\sin B$. La fórmula del seno lleva más.

**Olvidar el 2.** $\sin 2A = 2\sin A\cos A$, no $\sin A\cos A$.

</section>

<section data-box="strategy">

## Estrategia de concurso

**Cómo reconocerlo:** ángulos como $15°$, $75°$, $105°$, productos como $\sin x\cos x$, o un valor dado de $\sin x + \cos x$.

**Elige la fórmula por la forma:** un producto $\sin A\cos A$ es la mitad de $\sin 2A$. Una suma de ángulos conocidos usa la fórmula de la suma. Una suma $\sin x + \cos x$ se eleva al cuadrado.

**Tiempo:** de uno a tres minutos. Revisa las respuestas exactas con una estimación decimal rápida.

</section>

<section data-box="connections">

## Conexiones

Esto usa los valores del [círculo unitario](/es/pathway/trigonometry/01-unit-circle/) y el desarrollo de [cuadrados perfectos](/pathway/algebra-toolkit/02-perfect-squares/) del Nivel 3 (en inglés). Más adelante, los [números complejos](/es/pathway/complex-numbers/02-complex-plane/) dan una forma rápida de volver a sacar todas estas fórmulas.

</section>

<section data-box="summary">

## Recuerda esto

- $\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$.
- $\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B$.
- $\sin 2A = 2\sin A\cos A$.
- $\cos 2A = \cos^2 A - \sin^2 A = 1 - 2\sin^2 A = 2\cos^2 A - 1$.
- Si te dan $\sin x + \cos x$, elévalo al cuadrado para encontrar $\sin x\cos x$.

</section>
