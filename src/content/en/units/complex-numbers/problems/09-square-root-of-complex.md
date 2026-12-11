---
order: 9
difficulty: hard
lesson: 01-imaginary-unit
choices: ["2","3","4","5","6"]
answer: C
mistakes:
  A: "Check your values in both equations: x² − y² = 8 and 2xy = 6."
  B: "That is x alone. Add y."
  D: "Check 2xy = 6: with x = 3, y must be 1."
  E: "That is 2xy, the imaginary part. Find x and y first."
verify: "product(range(1, 10), range(-10, 10)).filter(([x, y]) => x * x - y * y === 8 && 2 * x * y === 6).map(([x, y]) => x + y)[0]"
---

Real numbers $x$ and $y$, with $x > 0$, satisfy $(x + yi)^2 = 8 + 6i$. What is $x + y$?

## Hint

Expand the square and match the real and imaginary parts.

## Hint 2

$x^2 - y^2 = 8$ and $2xy = 6$.

## Solution

**Step 1.** $(x + yi)^2 = x^2 - y^2 + 2xyi$, so $x^2 - y^2 = 8$ and $xy = 3$.

**Step 2.** Try $x = 3$, $y = 1$: $9 - 1 = 8$. It works, and $x > 0$.

**Step 3.** So $x + y = 4$. Check: $(3 + i)^2 = 9 + 6i - 1 = 8 + 6i$.

**Answer: (C) 4**
