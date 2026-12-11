---
order: 3
difficulty: easy
lesson: 01-remainder-and-factor
choices: ["-3","-1","0","1","3"]
answer: B
mistakes:
  A: "Check your arithmetic: 8 − 8 + 4 = 4, so 4k must be −4."
  C: "With k = 0, P(2) = 8 − 8 + 4 = 4, not 0."
  D: "Check the sign. You need 4k + 4 = 0."
  E: "Plug in x = 2 and set the result equal to 0."
verify: "range(-10, 10).find((k) => [1, k, -4, 4].reduce((acc, c) => acc * 2 + c, 0) === 0)"
---

For what value of $k$ is $x - 2$ a factor of $x^3 + kx^2 - 4x + 4$?

## Hint

By the Factor Theorem, $x - 2$ is a factor exactly when $P(2) = 0$.

## Hint 2

$P(2) = 8 + 4k - 8 + 4$.

## Solution

**Step 1.** We need $P(2) = 0$: $8 + 4k - 8 + 4 = 0$, so $4k + 4 = 0$.

**Step 2.** So $k = -1$. Check: $8 - 4 - 8 + 4 = 0$.

**Answer: (B) -1**
