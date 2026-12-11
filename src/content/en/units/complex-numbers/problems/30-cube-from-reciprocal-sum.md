---
order: 30
difficulty: hard
lesson: 03-roots-of-unity
choices: ["$-1$","$0$","$1$","$i$","$-i$"]
answer: A
mistakes:
  B: "$z$ isn't 0 (it has a reciprocal), so $z^3$ isn't 0."
  C: "Check the factoring: $(z + 1)(z^2 - z + 1) = z^3 + 1$."
  D: "$z^3$ comes out real. Multiply $z^2 - z + 1 = 0$ by $z + 1$."
  E: "$z^3$ comes out real. Multiply $z^2 - z + 1 = 0$ by $z + 1$."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(cprod(Array(3).fill(roots([1, -1, 1])[0])))"
---

A complex number $z$ satisfies $z + \frac{1}{z} = 1$. What is $z^3$?

## Hint

Multiply both sides by $z$ to get $z^2 - z + 1 = 0$.

## Hint 2

Multiply by $z + 1$: $(z + 1)(z^2 - z + 1) = z^3 + 1$.

## Solution

**Step 1.** $z^2 - z + 1 = 0$.

**Step 2.** Multiplying by $z + 1$ gives $z^3 + 1 = 0$, so $z^3 = -1$.

So $z$ is a sixth root of unity, at angle $60°$ or $-60°$.

**Answer: (A) $-1$**
