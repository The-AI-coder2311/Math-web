---
order: 20
difficulty: hard
from: complex-numbers/03-roots-of-unity
choices: ["6","7","12","13","14"]
answer: E
mistakes:
  A: "That counts each distance as 1. They're the sides and diagonals of a heptagon, so they differ."
  B: "That's the product $|1 - \\omega||1 - \\omega^2| \\cdots |1 - \\omega^6|$, not the sum of the squares."
  C: "That's $6 \\times 2$. You left out the cosine terms. They add to $-1$, which adds 2 more."
  D: "That's $12 + 1$. Each square has $-2\\cos$, so the cosines add $-2(-1) = 2$, not 1."
verify: "Math.round(sum(range(1, 6).map((k) => (1 - Math.cos((2 * Math.PI * k) / 7)) ** 2 + Math.sin((2 * Math.PI * k) / 7) ** 2)))"
---

The seven 7th roots of unity are $1, \omega, \omega^2, \ldots, \omega^6$. What is the sum of the squared distances from 1 to each of the other six, $|1 - \omega|^2 + |1 - \omega^2|^2 + \cdots + |1 - \omega^6|^2$?

## Hint

Write $\omega^k = \cos\theta_k + i\sin\theta_k$. What is $|1 - \omega^k|^2$?

## Hint 2

$|1 - \omega^k|^2 = (1 - \cos\theta_k)^2 + \sin^2\theta_k = 2 - 2\cos\theta_k$. The cosines of all seven roots add to 0.

## Solution

**Step 1.** For each $k$, $|1 - \omega^k|^2 = (1 - \cos\theta_k)^2 + \sin^2\theta_k = 2 - 2\cos\theta_k$.

**Step 2.** All seven roots add to 0, so their real parts do too. Without the root 1, the six cosines add to $-1$.

**Step 3.** The sum is $6 \times 2 - 2(-1) = 14$.

**Answer: (E) 14**
