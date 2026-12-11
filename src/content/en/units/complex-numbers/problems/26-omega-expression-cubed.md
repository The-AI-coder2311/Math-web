---
order: 26
difficulty: medium
lesson: 03-roots-of-unity
choices: ["-8","-1","0","1","8"]
answer: A
mistakes:
  B: "Check the inside: 1 + ω = −ω², so the inside is −2ω², not −ω²."
  C: "The inside isn’t 0. Only 1 + ω + ω² is 0."
  D: "Check the sign: $(-2)^3 = -8$."
  E: "Check the sign: the inside is $-2\\omega^2$, and $(-2)^3 = -8$."
verify: "((z) => { const re = Math.round(z[0] * 1e6) / 1e6 + 0, im = Math.round(z[1] * 1e6) / 1e6 + 0; const imPart = (Math.abs(im) === 1 ? \"\" : String(Math.abs(im))) + \"i\"; if (im === 0) return String(re); if (re === 0) return (im < 0 ? \"-\" : \"\") + imPart; return re + (im < 0 ? \" - \" : \" + \") + imPart; })(((w) => { const inside = [1 + w[0] - cprod([w, w])[0], w[1] - cprod([w, w])[1]]; return cprod(Array(3).fill(inside)); })([-0.5, Math.sqrt(3) / 2]))"
---

Let $\omega$ be a solution of $z^3 = 1$ other than 1. What is $(1 + \omega - \omega^2)^3$?

## Hint

Use $1 + \omega = -\omega^2$.

## Hint 2

The inside is $-\omega^2 - \omega^2 = -2\omega^2$.

## Solution

**Step 1.** Since $1 + \omega + \omega^2 = 0$, we have $1 + \omega = -\omega^2$, so the inside is $-2\omega^2$.

**Step 2.** $(-2\omega^2)^3 = -8\omega^6 = -8$.

**Answer: (A) -8**
