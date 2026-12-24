---
order: 30
difficulty: hard
lesson: 03-functions-as-machines
choices: ["20", "190", "200", "210", "400"]
answer: D
mistakes:
  A: "That would be right if $f(x + y) = f(x) + f(y)$. The $xy$ adds more."
  B: "That's $f(19)$. Take one more step."
  C: "That's $\\frac{20^2}{2}$. Check the pattern on small cases: 1, 3, 6, 10."
  E: "That's $20^2$. Check the pattern on small cases: 1, 3, 6, 10."
verify: "range(1, 19).reduce((value, n) => value + 1 + n, 1)"
---

A function on the positive integers satisfies $f(x + y) = f(x) + f(y) + xy$ for all positive integers $x$ and $y$, and $f(1) = 1$. What is $f(20)$?

## Hint

Put in $y = 1$ to see how $f$ grows by one step.

## Hint 2

$f(x + 1) = f(x) + 1 + x$. Work out $f(2)$, $f(3)$ and $f(4)$.

## Solution

With $y = 1$, $f(x + 1) = f(x) + x + 1$. So $f(2) = 1 + 2$, $f(3) = 1 + 2 + 3$, and in general $f(n)$ is the sum of the integers from 1 to $n$. So $f(20) = \frac{20 \times 21}{2} = 210$.

**Answer: (D) 210**
