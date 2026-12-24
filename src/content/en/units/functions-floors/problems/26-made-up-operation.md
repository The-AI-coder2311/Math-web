---
order: 26
difficulty: medium
lesson: 03-functions-as-machines
choices: ["5", "6", "11", "20", "23"]
answer: E
mistakes:
  A: "That's $1 \\star 2$. Now combine it with 3."
  B: "That multiplies the three numbers. Use the rule instead."
  C: "That's $2 \\star 3$. The parentheses are around $1 \\star 2$."
  D: "That leaves out the last $+\\,3$ in $5 \\star 3$."
verify: "((s) => s(s(1, 2), 3))((a, b) => a * b + a + b)"
---

For real numbers $a$ and $b$, define $a \star b = ab + a + b$. What is $(1 \star 2) \star 3$?

## Hint

A made-up symbol is a function with two inputs. Follow the rule.

## Hint 2

$1 \star 2 = 1 \times 2 + 1 + 2 = 5$.

## Solution

$1 \star 2 = 2 + 1 + 2 = 5$. Then $5 \star 3 = 15 + 5 + 3 = 23$.

**Answer: (E) 23**
