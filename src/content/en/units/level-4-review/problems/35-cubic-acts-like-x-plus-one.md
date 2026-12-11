---
order: 35
difficulty: hard
from: polynomials/01-remainder-and-factor
choices: ["4","6","9","10","16"]
answer: D
mistakes:
  A: "That is 3 + 1. Add the cubic part, 3 × 2 × 1 = 6."
  B: "That is only the cubic part. Add x + 1 = 4."
  C: "Check the product at x = 3: 3 × 2 × 1 = 6, then add 4."
  E: "Check the extra part. It is x(x − 1)(x − 2), which is 6 at x = 3."
verify: "(([b, c, d]) => 27 + 9 * b + 3 * c + d)(product(range(-20, 20), range(-20, 20), range(-20, 20)).find(([b, c, d]) => d === 1 && 1 + b + c + d === 2 && 8 + 4 * b + 2 * c + d === 3))"
---

$P(x)$ is a cubic with leading coefficient 1, and $P(0) = 1$, $P(1) = 2$ and $P(2) = 3$. What is $P(3)$?

## Hint

Look at $P(x) - (x + 1)$.

## Hint 2

$P(x) - (x + 1) = x(x - 1)(x - 2)$.

## Solution

$P(x) - (x + 1)$ is a monic cubic that is 0 at 0, 1 and 2, so it equals $x(x - 1)(x - 2)$. Then $P(3) = 4 + 3 \times 2 \times 1 = 10$.

**Answer: (D) 10**
