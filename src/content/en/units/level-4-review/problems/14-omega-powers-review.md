---
order: 14
difficulty: medium
from: complex-numbers/03-roots-of-unity
choices: ["-2","-1","0","1"]
answer: B
mistakes:
  A: "The two powers are different cube roots, not both equal to −1."
  C: "That would be $1 + \\omega + \\omega^2$. Here the 1 is missing."
  D: "Reduce the exponents mod 3: they leave 1 and 2."
verify: "Math.round(((w) => cprod(Array(2026).fill(w))[0] + cprod(Array(2027).fill(w))[0])([-0.5, Math.sqrt(3) / 2]))"
---

Let $\omega$ be a solution of $z^3 = 1$ other than 1. What is $\omega^{2026} + \omega^{2027}$?

## Hint

Reduce the exponents mod 3.

## Hint 2

$2026 = 3 \times 675 + 1$.

## Solution

$\omega^{2026} = \omega$ and $\omega^{2027} = \omega^2$. Since $1 + \omega + \omega^2 = 0$, the sum is $-1$.

**Answer: (B) -1**
