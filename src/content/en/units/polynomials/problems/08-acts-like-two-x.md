---
order: 8
difficulty: hard
lesson: 01-remainder-and-factor
choices: ["10","24","30","34","40"]
answer: D
mistakes:
  A: "That is 2 × 5. You also need the cubic part, (x − 1)(x − 2)(x − 3), at x = 5."
  B: "That is only the cubic part at x = 5. Add 2x = 10."
  C: "Check the product: 4 × 3 × 2 = 24, and then add 10."
  E: "Check the extra part at x = 5: (5 − 1)(5 − 2)(5 − 3) = 24, not 30."
verify: "(([b, c, d]) => 125 + 25 * b + 5 * c + d)(product(range(-20, 20), range(-20, 20), range(-20, 20)).find(([b, c, d]) => 1 + b + c + d === 2 && 8 + 4 * b + 2 * c + d === 4 && 27 + 9 * b + 3 * c + d === 6))"
---

$P(x)$ is a cubic polynomial with leading coefficient 1. If $P(1) = 2$, $P(2) = 4$ and $P(3) = 6$, what is $P(5)$?

## Hint

Look at $P(x) - 2x$. Where is it zero?

## Hint 2

$P(x) - 2x$ is a cubic with leading coefficient 1 and roots 1, 2 and 3.

## Solution

**Step 1.** $P(x) - 2x$ is 0 at $x = 1, 2, 3$, and it has leading coefficient 1. By the Factor Theorem,

$$P(x) - 2x = (x - 1)(x - 2)(x - 3)$$

**Step 2.** So $P(5) = 10 + 4 \times 3 \times 2 = 34$.

**Answer: (D) 34**
