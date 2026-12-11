---
order: 24
difficulty: medium
lesson: 03-building-new-polynomials
choices: ["40","48","52","56","64"]
answer: C
mistakes:
  A: "Check the recurrence: p₃ = 4 × p₂ − p₁, with p₂ = 14."
  B: "You may have used p₂ = 12. It is 4² − 2 × 1 = 14."
  D: "That is 4 × 14. Subtract p₁ = 4."
  E: "That is the sum of the roots cubed, 4³."
verify: "Math.round((2 + Math.sqrt(3)) ** 3 + (2 - Math.sqrt(3)) ** 3)"
---

Let $r$ and $s$ be the roots of $x^2 - 4x + 1$. What is $r^3 + s^3$?

## Hint

Each root satisfies $r^2 = 4r - 1$. That gives a rule for $p_n = r^n + s^n$.

## Hint 2

$p_n = 4p_{n-1} - p_{n-2}$, with $p_0 = 2$ and $p_1 = 4$.

## Solution

**Step 1.** Use $p_n = 4p_{n-1} - p_{n-2}$ with $p_0 = 2$ and $p_1 = 4$.

**Step 2.** $p_2 = 16 - 2 = 14$ and $p_3 = 4 \times 14 - 4 = 52$.

**Answer: (C) 52**

## Another way

$r^3 + s^3 = (r + s)^3 - 3rs(r + s) = 64 - 12 = 52$.
