---
order: 26
difficulty: medium
lesson: 03-roots-of-unity
choices: ["-8","-1","0","1","8"]
answer: A
mistakes:
  B: "Revisa lo de adentro: 1 + ω = −ω², así que adentro queda −2ω², no −ω²."
  C: "Lo de adentro no es 0. Solo 1 + ω + ω² es 0."
  D: "Revisa el signo: $(-2)^3 = -8$."
  E: "Revisa el signo: lo de adentro es $-2\\omega^2$, y $(-2)^3 = -8$."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(((w) => { const inside = [1 + w[0] - cprod([w, w])[0], w[1] - cprod([w, w])[1]]; return cprod(Array(3).fill(inside)); })([-0.5, Math.sqrt(3) / 2]))"
---

Sea $\omega$ una solución de $z^3 = 1$ distinta de 1. ¿Cuánto es $(1 + \omega - \omega^2)^3$?

## Hint

Usa $1 + \omega = -\omega^2$.

## Hint 2

Lo de adentro es $-\omega^2 - \omega^2 = -2\omega^2$.

## Solution

**Paso 1.** Como $1 + \omega + \omega^2 = 0$, tenemos $1 + \omega = -\omega^2$, así que lo de adentro es $-2\omega^2$.

**Paso 2.** $(-2\omega^2)^3 = -8\omega^6 = -8$.

**Respuesta: (A) -8**
