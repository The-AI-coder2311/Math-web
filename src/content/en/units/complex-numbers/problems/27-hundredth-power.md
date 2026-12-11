---
order: 27
difficulty: hard
lesson: 03-roots-of-unity
choices: ["-2","-1","0","1","2"]
answer: B
mistakes:
  A: "That would need z¹⁰⁰ = −1. Reduce 100 mod 6 first."
  C: "Check the powers: z⁶ = 1, so z¹⁰⁰ = z⁴, and z⁴ + z⁻⁴ isn’t 0."
  D: "That is $z + \\frac{1}{z}$. The question asks about the 100th power."
  E: "That would need z¹⁰⁰ = 1, but 100 isn’t a multiple of 6."
verify: "Math.round(2 * cprod(Array(100).fill(roots([1, -1, 1])[0]))[0])"
---

A complex number $z$ satisfies $z + \frac{1}{z} = 1$. What is $z^{100} + \frac{1}{z^{100}}$?

## Hint

Multiply by $z$: $z^2 - z + 1 = 0$. Multiply that by $z + 1$.

## Hint 2

$(z + 1)(z^2 - z + 1) = z^3 + 1 = 0$, so $z^3 = -1$ and $z^6 = 1$.

## Solution

**Step 1.** From $z^2 - z + 1 = 0$, multiplying by $z + 1$ gives $z^3 = -1$, so $z^6 = 1$.

**Step 2.** $100 = 6 \times 16 + 4$, so $z^{100} = z^4 = z^3 \cdot z = -z$, and $\frac{1}{z^{100}} = -\frac{1}{z}$.

**Step 3.** The sum is $-\left(z + \frac{1}{z}\right) = -1$.

**Answer: (B) -1**
