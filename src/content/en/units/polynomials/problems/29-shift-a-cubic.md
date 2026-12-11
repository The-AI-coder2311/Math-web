---
order: 29
difficulty: medium
lesson: 03-building-new-polynomials
choices: ["-29","-1","11","29","33"]
answer: D
mistakes:
  A: "That is P(−2). For three roots, (r + 2)(s + 2)(t + 2) = −P(−2)."
  B: "That is P(0) with the product sign. Plug in −2."
  C: "Check P(−2): −8 − 12 − 8 − 1 = −29."
  E: "Check the sign of the x² term at x = −2: −3 × 4 = −12."
verify: "(() => { const A = [[2, 0, 1], [1, 2, -4], [0, 1, 5]]; return A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]); })()"
---

Let $r$, $s$ and $t$ be the roots of $P(x) = x^3 - 3x^2 + 4x - 1$. What is $(r + 2)(s + 2)(t + 2)$?

## Hint

$P(x) = (x - r)(x - s)(x - t)$. Which value of $x$ makes each factor look like $r + 2$?

## Hint 2

$P(-2) = (-2 - r)(-2 - s)(-2 - t) = -(r + 2)(s + 2)(t + 2)$.

## Solution

**Step 1.** $P(-2) = -(r + 2)(s + 2)(t + 2)$, since there are three sign flips.

**Step 2.** $P(-2) = -8 - 12 - 8 - 1 = -29$, so the answer is 29.

**Answer: (D) 29**

## Another way

Expand: $rst + 2(rs + st + tr) + 4(r + s + t) + 8 = 1 + 8 + 12 + 8 = 29$.
