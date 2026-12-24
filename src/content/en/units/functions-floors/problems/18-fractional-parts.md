---
order: 18
difficulty: medium
lesson: 02-the-floor-function
choices: ["0", "0.3", "0.7", "1", "1.4"]
answer: D
mistakes:
  A: "The fractional part of $-3.7$ isn't $-0.7$. A fractional part is never negative."
  B: "That's only the second part. Add the first."
  C: "That's only the first part. Add the second."
  E: "The floor of $-3.7$ is $-4$, so its fractional part isn't 0.7."
verify: "((f) => Math.round((f(3.7) + f(-3.7)) * 1000) / 1000)((x) => x - Math.floor(x))"
---

The fractional part of a number $x$ is $\{x\} = x - \lfloor x \rfloor$. What is $\{3.7\} + \{-3.7\}$?

## Hint

Find both floors first.

## Hint 2

$\lfloor -3.7 \rfloor = -4$.

## Solution

$\{3.7\} = 3.7 - 3 = 0.7$ and $\{-3.7\} = -3.7 + 4 = 0.3$. The sum is $0.7 + 0.3 = 1$.

**Answer: (D) 1**
