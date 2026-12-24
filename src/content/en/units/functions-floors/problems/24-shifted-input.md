---
order: 24
difficulty: medium
lesson: 03-functions-as-machines
choices: ["2", "5", "17", "26", "65"]
answer: B
mistakes:
  A: "That's the value of $x$ to use. Now find $x^2 + 1$."
  C: "That uses $x = 4$. You need $x + 3 = 5$."
  D: "That uses $x = 5$. But then you'd have $f(8)$."
  E: "That uses $x = 8$. Solve $x + 3 = 5$ instead."
verify: "range(-20, 20).filter((x) => x + 3 === 5).map((x) => x * x + 1)[0]"
---

A function satisfies $f(x + 3) = x^2 + 1$ for every real number $x$. What is $f(5)$?

## Hint

You want the input, $x + 3$, to equal 5.

## Hint 2

Which $x$ makes $x + 3 = 5$?

## Solution

To get $f(5)$, choose $x$ so that $x + 3 = 5$. That's $x = 2$. Then $f(5) = 2^2 + 1 = 5$.

**Answer: (B) 5**
