---
order: 17
difficulty: hard
from: polynomials/01-remainder-and-factor
choices: ["18","22","34","40","46"]
answer: D
mistakes:
  A: "That's the next step, 18, not the next value. Add it to 22."
  B: "That's the remainder at $x = 3$. The remainder polynomial keeps changing after that."
  C: "That keeps the step at 12. For a quadratic, the steps grow by the same amount each time: 6, 12, 18."
  E: "That doubles the step to 24. For a quadratic, the steps grow by a constant 6, not by doubling."
verify: "((x) => (4 * ((x - 2) * (x - 3))) / 2 + (10 * ((x - 1) * (x - 3))) / -1 + (22 * ((x - 1) * (x - 2))) / 2)(4)"
---

A polynomial $P(x)$ leaves a remainder of 4 when divided by $x - 1$, a remainder of 10 when divided by $x - 2$, and a remainder of 22 when divided by $x - 3$. Let $R(x)$ be the remainder when $P(x)$ is divided by $(x - 1)(x - 2)(x - 3)$. What is $R(4)$?

## Hint

$R(x)$ has degree at most 2. What are $R(1)$, $R(2)$ and $R(3)$?

## Hint 2

Write $P(x) = (x - 1)(x - 2)(x - 3)Q(x) + R(x)$ and plug in $x = 1, 2, 3$. Then $R(1) = 4$, $R(2) = 10$ and $R(3) = 22$.

## Solution

**Step 1.** Write $P(x) = (x - 1)(x - 2)(x - 3)Q(x) + R(x)$, where $R$ has degree at most 2. At $x = 1, 2, 3$ the first part is 0, so $R(1) = 4$, $R(2) = 10$ and $R(3) = 22$.

**Step 2.** Let $R(x) = ax^2 + bx + c$. Subtracting the equations in pairs: $3a + b = 6$ and $5a + b = 12$. So $a = 3$, $b = -3$ and $c = 4$.

**Step 3.** Then $R(4) = 3 \cdot 16 - 3 \cdot 4 + 4 = 40$.

**Answer: (D) 40**

## Another way

The values 4, 10, 22 go up by 6, then 12. For a quadratic the steps grow by the same amount each time, so the next step is 18 and $R(4) = 22 + 18 = 40$.
