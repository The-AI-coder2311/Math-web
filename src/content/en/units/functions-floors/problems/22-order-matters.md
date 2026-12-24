---
order: 22
difficulty: easy
lesson: 03-functions-as-machines
choices: ["9", "11", "23", "99", "121"]
answer: E
mistakes:
  A: "That's $g(3)$. Start with $f$, since it's on the inside."
  B: "That's $f(3)$. Now put it into $g$."
  C: "That's $f(g(3))$, the other order."
  D: "That multiplies $f(3)$ and $g(3)$."
verify: "((f, g) => g(f(3)))((x) => 2 * x + 5, (x) => x * x)"
---

If $f(x) = 2x + 5$ and $g(x) = x^2$, what is $g(f(3))$?

## Hint

The inside function goes first.

## Hint 2

$f(3) = 11$.

## Solution

$f(3) = 2 \times 3 + 5 = 11$, and $g(11) = 11^2 = 121$.

**Answer: (E) 121**
