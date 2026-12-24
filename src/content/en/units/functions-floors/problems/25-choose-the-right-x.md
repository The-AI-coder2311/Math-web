---
order: 25
difficulty: medium
lesson: 03-functions-as-machines
choices: ["4", "22", "28", "46", "82"]
answer: C
mistakes:
  A: "That's the value of $x$ to use. Now find $6x + 4$."
  B: "That uses $x = 3$, which gives $f(5)$."
  D: "That uses $x = 7$. But then you'd have $f(13)$."
  E: "That uses $x = 13$. Solve $2x - 1 = 7$ instead."
verify: "range(-50, 50).filter((x) => 2 * x - 1 === 7).map((x) => 6 * x + 4)[0]"
---

A function satisfies $f(2x - 1) = 6x + 4$ for every real number $x$. What is $f(7)$?

## Hint

You want the input, $2x - 1$, to equal 7.

## Hint 2

$2x - 1 = 7$ when $x = 4$.

## Solution

Set $2x - 1 = 7$, so $x = 4$. Then $f(7) = 6 \times 4 + 4 = 28$.

**Answer: (C) 28**
