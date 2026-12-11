---
order: 22
difficulty: easy
lesson: 03-roots-of-unity
choices: ["-1","0","1","2","3"]
answer: A
mistakes:
  B: "That is $1 + \\omega + \\omega^2$. Here there is no 1 added."
  C: "Reduce the exponents mod 3: 10 leaves 1 and 20 leaves 2."
  D: "$\\omega^{10}$ and $\\omega^{20}$ aren't both 1. Reduce the exponents mod 3."
  E: "That would need all three cube roots to equal 1."
verify: "Math.round(((w) => cprod(Array(10).fill(w))[0] + cprod(Array(20).fill(w))[0])([-0.5, Math.sqrt(3) / 2]))"
---

Let $\omega$ be a solution of $z^3 = 1$ other than 1. What is $\omega^{10} + \omega^{20}$?

## Hint

$\omega^3 = 1$, so reduce the exponents mod 3.

## Hint 2

$\omega^{10} = \omega$ and $\omega^{20} = \omega^2$. And $1 + \omega + \omega^2 = 0$.

## Solution

**Step 1.** $\omega^{10} = \omega$ and $\omega^{20} = \omega^2$.

**Step 2.** Since $1 + \omega + \omega^2 = 0$, we have $\omega + \omega^2 = -1$.

**Answer: (A) -1**
