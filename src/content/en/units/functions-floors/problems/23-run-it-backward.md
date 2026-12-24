---
order: 23
difficulty: easy
lesson: 03-functions-as-machines
choices: ["1.5", "5", "6", "20", "45"]
answer: B
mistakes:
  A: "Undoing $-7$ means adding 7, not subtracting it."
  C: "That subtracts 7 and never divides by 4."
  D: "That's $4x$. Divide by 4."
  E: "That's $f(13)$. You need the input that gives 13."
verify: "range(-50, 50).find((x) => 4 * x - 7 === 13)"
---

If $f(x) = 4x - 7$ and $f(a) = 13$, what is $a$?

## Hint

Solve $4a - 7 = 13$.

## Hint 2

Undo the steps in reverse order: add 7, then divide by 4.

## Solution

$4a - 7 = 13$, so $4a = 20$ and $a = 5$. Check: $4 \times 5 - 7 = 13$.

**Answer: (B) 5**
