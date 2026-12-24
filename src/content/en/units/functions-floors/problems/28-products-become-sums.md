---
order: 28
difficulty: medium
lesson: 03-functions-as-machines
choices: ["8", "15", "16", "19", "90"]
answer: D
mistakes:
  A: "That's $f(6)$. Factor 72 all the way."
  B: "That's $f(2)$ times $f(3)$. The rule adds."
  C: "That's $f(36)$. Since $72 = 36 \\times 2$, add another $f(2)$."
  E: "That multiplies $f(8) = 9$ by $f(9) = 10$. The rule adds them."
verify: "((count) => 3 * count(2) + 5 * count(3))((p) => range(1, 9).filter((k) => 72 % p ** k === 0).length)"
---

A function on the positive integers satisfies $f(xy) = f(x) + f(y)$ for all positive integers $x$ and $y$. If $f(2) = 3$ and $f(3) = 5$, what is $f(72)$?

## Hint

Break 72 into primes.

## Hint 2

$72 = 2 \times 2 \times 2 \times 3 \times 3$.

## Solution

Each prime factor adds its own value. Since $72 = 2^3 \times 3^2$, $f(72) = 3 f(2) + 2 f(3) = 3 \times 3 + 2 \times 5 = 19$.

**Answer: (D) 19**
