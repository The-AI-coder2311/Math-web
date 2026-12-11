---
order: 24
difficulty: medium
from: polynomials/03-building-new-polynomials
choices: ["-28","-19","-10","10","28"]
answer: C
mistakes:
  A: "That uses $c = -9$. The constant is the product of the new roots, $r^2s^2 = 9$."
  B: "That's $b$ alone. Add $c = 9$."
  D: "That flips both signs. $b$ is minus the sum of the new roots, and $c$ is their product."
  E: "That uses $b = 19$. The new roots add to 19, so $b = -19$."
verify: "((z) => Math.round(-(z[0] + z[1]) + z[0] * z[1]))(roots([1, -5, 3]).map((p) => p[0] ** 2))"
---

The roots of $x^2 - 5x + 3$ are $r$ and $s$. The quadratic $x^2 + bx + c$ has roots $r^2$ and $s^2$. What is $b + c$?

## Hint

You don't need $r$ and $s$. Find the sum and the product of $r^2$ and $s^2$.

## Hint 2

$r^2 + s^2 = (r + s)^2 - 2rs$.

## Solution

**Step 1.** Vieta's formulas give $r + s = 5$ and $rs = 3$.

**Step 2.** The new roots add to $r^2 + s^2 = 5^2 - 2 \cdot 3 = 19$ and multiply to $(rs)^2 = 9$.

**Step 3.** So the new quadratic is $x^2 - 19x + 9$. Then $b + c = -19 + 9 = -10$.

**Answer: (C) -10**
