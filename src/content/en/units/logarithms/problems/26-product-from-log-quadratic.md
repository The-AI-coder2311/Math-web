---
order: 26
difficulty: medium
lesson: 03-log-equations
choices: ["5","6","12","32","64"]
answer: D
mistakes:
  A: "That is the sum of the values of log₂ x. Convert them to x."
  B: "That is the product of the values of log₂ x. Convert them to x first."
  C: "That adds 4 and 8. The question asks for the product."
  E: "That is 8 × 8. The two solutions are 4 and 8."
verify: "range(1, 1000).filter((x) => Math.abs(Math.log2(x) ** 2 - 5 * Math.log2(x) + 6) < 1e-9).reduce((p, x) => p * x, 1)"
---

What is the product of all solutions of $(\log_2 x)^2 - 5\log_2 x + 6 = 0$?

## Hint

Let $u = \log_2 x$.

## Hint 2

$u^2 - 5u + 6 = 0$ gives $u = 2$ or $u = 3$.

## Solution

**Step 1.** With $u = \log_2 x$: $(u - 2)(u - 3) = 0$, so $u = 2$ or $u = 3$.

**Step 2.** So $x = 4$ or $x = 8$, and the product is 32.

**A shortcut:** the product of the solutions is $2^{u_1 + u_2} = 2^5 = 32$, using the sum from Vieta.

**Answer: (D) 32**
