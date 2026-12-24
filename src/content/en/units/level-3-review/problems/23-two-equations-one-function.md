---
order: 23
difficulty: hard
from: functions-floors/03-functions-as-machines
choices: ["0", "2", "4", "8", "12"]
answer: C
mistakes:
  A: "That's $f(6)$. The question asks for $f(2)$."
  B: "That's the input, not the output."
  D: "Check the last division: $32 \\div 8 = 4$."
  E: "That's the right side when $x = 6$, not $f(2)$."
verify: "range(-100, 100).find((a) => 3 * a + (4 - a) / 3 === 12)"
---

A function satisfies $f(x) + 3f(8 - x) = 2x$ for every real number $x$. What is $f(2)$?

## Hint

Put in $x = 2$. Which other value of $f$ appears?

## Hint 2

Now put in $x = 6$.

## Solution

Let $a = f(2)$ and $b = f(6)$. Putting in $x = 2$ gives $a + 3b = 4$, and $x = 6$ gives $b + 3a = 12$. So $b = 12 - 3a$, and $a + 3(12 - 3a) = 4$. That's $36 - 8a = 4$, so $a = 4$. Check: $b = 0$, and $4 + 3 \times 0 = 4$.

**Answer: (C) 4**
