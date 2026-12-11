---
order: 16
difficulty: medium
lesson: 02-log-rules
choices: ["1","2","3","1000"]
answer: C
mistakes:
  A: "Junta primero los términos en un solo logaritmo. El producto de las fracciones se cancela en cadena."
  B: "Revisa la última fracción. El producto termina en 1000/999, que deja 1000."
  D: "Ese es el producto dentro del logaritmo. Saca su logaritmo."
verify: "Math.round(sum(range(1, 999).map((k) => Math.log10(1 + 1 / k))))"
---

¿Cuánto es $\log \frac{2}{1} + \log \frac{3}{2} + \log \frac{4}{3} + \cdots + \log \frac{1000}{999}$? (La base es 10.)

## Hint

La regla del producto convierte la suma en el logaritmo de un gran producto.

## Hint 2

En el producto, cada numerador se cancela con el siguiente denominador.

## Solution

**Paso 1.** La suma es $\log\left(\frac{2}{1} \times \frac{3}{2} \times \cdots \times \frac{1000}{999}\right)$.

**Paso 2.** El producto se cancela en cadena y queda $\frac{1000}{1} = 1000$, y $\log 1000 = 3$.

**Respuesta: (C) 3**
