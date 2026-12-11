---
order: 22
difficulty: easy
lesson: 03-building-new-polynomials
choices: ["-5","-3","3","5","9"]
answer: B
mistakes:
  A: "Check the arithmetic: 1 − 6 + 2 = −3."
  C: "Check the sign: (r − 1)(s − 1) equals (1 − r)(1 − s), which is P(1) = −3."
  D: "That is P(−1) with a sign slip. Plug in 1."
  E: "That is P(−1). Shifting by −1 means plugging in 1."
verify: "((rr, ss) => Math.round((rr - 1) * (ss - 1)))(3 + Math.sqrt(7), 3 - Math.sqrt(7))"
---

Let $r$ and $s$ be the roots of $x^2 - 6x + 2$. What is $(r - 1)(s - 1)$?

## Hint

Since $x^2 - 6x + 2 = (x - r)(x - s)$, try plugging in $x = 1$.

## Hint 2

$(1 - r)(1 - s) = (r - 1)(s - 1)$, because there are two sign flips.

## Solution

**Step 1.** $(r - 1)(s - 1) = (1 - r)(1 - s) = P(1)$.

**Step 2.** $P(1) = 1 - 6 + 2 = -3$.

**Answer: (B) -3**

## Another way

Expand: $rs - (r + s) + 1 = 2 - 6 + 1 = -3$.
