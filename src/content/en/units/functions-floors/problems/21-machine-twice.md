---
order: 21
difficulty: easy
lesson: 03-functions-as-machines
choices: ["4", "8", "10", "16", "28"]
answer: C
mistakes:
  A: "That's $f(2)$. Put it through the machine once more."
  B: "That doubles $f(2)$. $f(f(2))$ means using $f$ again."
  D: "That squares $f(2)$. $f(f(2))$ means using $f$ again."
  E: "That uses $f$ three times."
verify: "((f) => f(f(2)))((x) => 3 * x - 2)"
---

If $f(x) = 3x - 2$, what is $f(f(2))$?

## Hint

Start with the inside.

## Hint 2

$f(2) = 4$. Now find $f(4)$.

## Solution

$f(2) = 3 \times 2 - 2 = 4$, and $f(4) = 3 \times 4 - 2 = 10$.

**Answer: (C) 10**
