---
order: 11
difficulty: easy
lesson: 02-the-floor-function
choices: ["-7", "-1", "0", "1", "7"]
answer: B
mistakes:
  A: "The second floor is positive: it's 3, not $-3$."
  C: "The floor goes down, not toward 0. $\\lfloor -3.2 \\rfloor$ isn't $-3$."
  D: "That rounds both numbers up. The floor rounds down."
  E: "$\\lfloor -3.2 \\rfloor$ is negative."
verify: "Math.floor(-3.2) + Math.floor(3.2)"
---

What is $\lfloor -3.2 \rfloor + \lfloor 3.2 \rfloor$?

## Hint

The floor is the greatest integer that isn't above the number.

## Hint 2

On the number line, step left from $-3.2$ to the next integer.

## Solution

Going left from $-3.2$, the first integer is $-4$. Going left from 3.2, it's 3. The sum is $-4 + 3 = -1$.

**Answer: (B) -1**
