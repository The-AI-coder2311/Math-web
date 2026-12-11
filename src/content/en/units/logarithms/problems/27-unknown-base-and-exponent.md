---
order: 27
difficulty: hard
lesson: 03-log-equations
choices: ["$\\frac{1}{3}$","1","3","9","27"]
answer: C
mistakes:
  A: "That is one of the solutions. Multiply both."
  B: "That would happen if the logs were opposites. Here they are 2 and −1, which add to 1."
  D: "That is one of the solutions. Multiply it by the other, 1/3."
  E: "That is 9 × 3. The two solutions are 9 and 1/3."
verify: "toFraction(range(1, 9999).map((k) => k / 27).filter((x) => Math.abs(x ** (Math.log(x) / Math.log(3)) - 9 * x) < 1e-6).reduce((p, x) => p * x, 1))"
---

What is the product of all positive solutions of $x^{\log_3 x} = 9x$?

## Hint

Take $\log_3$ of both sides.

## Hint 2

$(\log_3 x)^2 = 2 + \log_3 x$. Let $u = \log_3 x$.

## Solution

**Step 1.** Taking $\log_3$ of both sides: $(\log_3 x)^2 = \log_3 9 + \log_3 x = 2 + \log_3 x$.

**Step 2.** With $u = \log_3 x$: $u^2 - u - 2 = (u - 2)(u + 1) = 0$, so $u = 2$ or $u = -1$.

**Step 3.** So $x = 9$ or $x = \frac{1}{3}$, and the product is 3.

**Answer: (C) 3**
