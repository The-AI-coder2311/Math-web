---
order: 4
difficulty: easy
from: polynomials/01-remainder-and-factor
choices: ["-19","-7","1","5","17"]
answer: D
mistakes:
  A: "That's $P(-2)$. Dividing by $x - 2$ means you plug in $x = 2$."
  B: "That's $P(0)$, the constant term. Plug in $x = 2$."
  C: "Check $2^5$. It is 32."
  E: "That uses $2^2$ in the middle term. It's $3 \\cdot 2^3 = 24$."
verify: "((x) => x ** 5 - 3 * x ** 3 + 2 * x - 7)(2)"
---

What is the remainder when $x^5 - 3x^3 + 2x - 7$ is divided by $x - 2$?

## Hint

The Remainder Theorem: dividing $P(x)$ by $x - a$ leaves remainder $P(a)$.

## Hint 2

Find $P(2)$. You don't need long division.

## Solution

By the Remainder Theorem, the remainder is $P(2)$:

$2^5 - 3 \cdot 2^3 + 2 \cdot 2 - 7 = 32 - 24 + 4 - 7 = 5$.

**Answer: (D) 5**
