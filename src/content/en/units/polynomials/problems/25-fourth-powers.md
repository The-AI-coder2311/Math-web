---
order: 25
difficulty: medium
lesson: 03-building-new-polynomials
choices: ["14","24","32","34","36"]
answer: D
mistakes:
  A: "That is p₃. Go one more step."
  B: "Check p₂. It is 2² − 2 × (−1) = 6."
  C: "Check the recurrence sign. For x² − 2x − 1, it is pₙ = 2pₙ₋₁ + pₙ₋₂."
  E: "That is p₂ squared. Use the recurrence, or subtract 2(rs)² = 2."
verify: "Math.round((1 + Math.sqrt(2)) ** 4 + (1 - Math.sqrt(2)) ** 4)"
---

Let $r$ and $s$ be the roots of $x^2 - 2x - 1$. What is $r^4 + s^4$?

## Hint

Each root satisfies $r^2 = 2r + 1$.

## Hint 2

So $p_n = 2p_{n-1} + p_{n-2}$, with $p_0 = 2$ and $p_1 = 2$.

## Solution

**Step 1.** $p_2 = 2 \times 2 + 2 = 6$, $p_3 = 2 \times 6 + 2 = 14$, $p_4 = 2 \times 14 + 6 = 34$.

**Answer: (D) 34**

## Another way

$r^4 + s^4 = (r^2 + s^2)^2 - 2(rs)^2 = 36 - 2 = 34$.
