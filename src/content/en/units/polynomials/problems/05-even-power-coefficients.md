---
order: 5
difficulty: medium
lesson: 01-remainder-and-factor
choices: ["61","121","122","243","244"]
answer: C
mistakes:
  A: "That is half of 122. Check the formula: add P(1) and P(−1), then divide by 2 once."
  B: "Check P(−1). It is (−1 + 2)^5 = 1, so the sum is 243 + 1."
  D: "That is the sum of all the coefficients, P(1)."
  E: "That is P(1) + P(−1). Divide by 2."
verify: "sum(Array(5).fill([2, 1]).reduce((p, q) => Array.from({ length: p.length + q.length - 1 }, (_, i) => sum(q.map((c, j) => c * (p[i - j] ?? 0)))), [1]).filter((_, i) => i % 2 === 0))"
---

When $(x + 2)^5$ is multiplied out, what is the sum of the coefficients of the even powers of $x$, including the constant term?

## Hint

Compare $P(1)$ and $P(-1)$. In $P(-1)$, the odd powers flip sign.

## Hint 2

The even-power coefficients add to $\frac{P(1) + P(-1)}{2}$.

## Solution

**Step 1.** $P(1) = 3^5 = 243$ and $P(-1) = 1^5 = 1$.

**Step 2.** The even-power coefficients add to $\frac{243 + 1}{2} = 122$.

**Check:** the even-power terms are $32$, $80x^2$ and $10x^4$, and $32 + 80 + 10 = 122$.

**Answer: (C) 122**
