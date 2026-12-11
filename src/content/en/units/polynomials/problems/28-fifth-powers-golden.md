---
order: 28
difficulty: hard
lesson: 03-building-new-polynomials
choices: ["5","8","11","13","18"]
answer: C
mistakes:
  A: "That is the fifth Fibonacci number. The power sums follow the same rule but start at 2 and 1."
  B: "That is p₄ + 1. Check the list: 2, 1, 3, 4, 7, 11."
  D: "That is a Fibonacci number. The power sums start with p₀ = 2, not 1."
  E: "That is p₆. Count the terms again, starting from p₀."
verify: "Math.round(((1 + Math.sqrt(5)) / 2) ** 5 + ((1 - Math.sqrt(5)) / 2) ** 5)"
---

Let $r$ and $s$ be the roots of $x^2 - x - 1$. What is $r^5 + s^5$?

## Hint

Each root satisfies $r^2 = r + 1$, so $p_n = p_{n-1} + p_{n-2}$.

## Hint 2

Start with $p_0 = 2$ and $p_1 = 1$.

## Solution

**Step 1.** Use $p_n = p_{n-1} + p_{n-2}$ with $p_0 = 2$ and $p_1 = 1$.

**Step 2.** The list goes 2, 1, 3, 4, 7, 11. So $p_5 = 11$.

**Answer: (C) 11**
