---
order: 9
difficulty: hard
lesson: 01-what-is-a-log
choices: ["45","48","49","50","51"]
answer: D
mistakes:
  A: "Revisa con log 2 ≈ 0.301: 15 ÷ 0.301 es más o menos 49.8."
  B: "Revisa la división: 15 ÷ 0.301 es más o menos 49.8."
  C: "$2^{49}$ es más o menos $5.6 \\times 10^{14}$, todavía por debajo de $10^{15}$."
  E: "$2^{50}$ ya pasa de $10^{15}$, así que 51 no es el menor."
verify: "range(1, 100).find((n) => 2n ** BigInt(n) > 10n ** 15n)"
---

¿Cuál es el menor entero positivo $n$ tal que $2^n > 10^{15}$? Usa $\log 2 \approx 0.301$.

## Hint

Saca el logaritmo de ambos lados: $n \log 2 > 15$.

## Hint 2

$n > \frac{15}{0.301}$, que es un poco menos de 50.

## Solution

**Paso 1.** Sacando logaritmos, $n \log 2 > 15$, así que $n > \frac{15}{0.301} \approx 49.8$.

**Paso 2.** El menor entero que funciona es 50.

**Comprueba sin logaritmos:** $2^{10} = 1024$, así que $2^{50} = 1024^5$, que es un poco más que $1000^5 = 10^{15}$. Y $2^{49}$ es la mitad de eso, que es menos.

**Respuesta: (D) 50**
