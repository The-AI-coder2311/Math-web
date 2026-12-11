---
order: 6
difficulty: easy
from: complex-numbers/03-roots-of-unity
choices: ["-1","0","1","3","4053"]
answer: B
mistakes:
  A: "That's $\\omega + \\omega^2$. Don't forget the $+1$."
  C: "That's $\\omega^3$. Reduce each exponent by its remainder mod 3 first."
  D: "That treats $\\omega$ like 1. It's one of the other cube roots of 1."
  E: "That adds the exponents. They're powers, not numbers to add."
verify: "((p) => Math.round(p(2026) + p(2027) + 1))((n) => Math.cos((2 * Math.PI * n) / 3))"
---

Let $\omega$ be a cube root of 1 that is not real. What is $\omega^{2026} + \omega^{2027} + 1$?

## Hint

$\omega^3 = 1$, so only the remainder of the exponent mod 3 matters.

## Hint 2

$2025$ is a multiple of 3. The cube roots of 1 add to 0.

## Solution

**Step 1.** Since $2025$ is a multiple of 3, $\omega^{2026} = \omega$ and $\omega^{2027} = \omega^2$.

**Step 2.** The expression is $\omega + \omega^2 + 1$, the sum of all three cube roots of 1. That is 0, since they are the roots of $x^3 - 1$, which has no $x^2$ term.

**Answer: (B) 0**
