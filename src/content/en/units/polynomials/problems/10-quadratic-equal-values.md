---
order: 10
difficulty: hard
lesson: 01-remainder-and-factor
choices: ["-5","7","12","19","31"]
answer: D
mistakes:
  A: "Check the signs: (1 − 2)(1 − 5) = (−1)(−4) = +4."
  B: "That is the value at x = 2 and x = 5. At x = 1 there is an extra part."
  C: "You may have forgotten the leading coefficient, 3."
  E: "Check the extra part: 3 × (−1) × (−4) = 12, so P(1) = 7 + 12."
verify: "(([b, c]) => 3 + b + c)(product(range(-50, 50), range(-50, 50)).find(([b, c]) => 12 + 2 * b + c === 7 && 75 + 5 * b + c === 7))"
---

$P(x)$ is a quadratic with leading coefficient 3, and $P(2) = P(5) = 7$. What is $P(1)$?

## Hint

Look at $P(x) - 7$. Where is it zero?

## Hint 2

$P(x) - 7 = 3(x - 2)(x - 5)$.

## Solution

**Step 1.** $P(x) - 7$ has roots 2 and 5 and leading coefficient 3, so $P(x) = 7 + 3(x - 2)(x - 5)$.

**Step 2.** $P(1) = 7 + 3 \times (-1) \times (-4) = 7 + 12 = 19$.

**Answer: (D) 19**
