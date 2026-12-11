---
order: 7
difficulty: medium
lesson: 01-unit-circle
choices: ["$\\frac{17}{4}$","8","$\\frac{17}{2}$","9","17"]
answer: C
mistakes:
  A: "Each pair adds to 1, not 1/2."
  B: "Don't forget the middle term, $\\cos^2 45° = \\frac{1}{2}$."
  D: "The middle term is $\\cos^2 45° = \\frac{1}{2}$, not 1."
  E: "Each term is a square of a cosine, which is less than 1. Pair the terms instead of counting them."
verify: "toFraction(sum(range(1, 17).map((k) => Math.cos(5 * k * Math.PI / 180) ** 2)))"
---

What is $\cos^2 5° + \cos^2 10° + \cos^2 15° + \cdots + \cos^2 85°$?

## Hint

Pair $5°$ with $85°$, $10°$ with $80°$, and so on.

## Hint 2

$\cos^2\theta + \cos^2(90° - \theta) = \cos^2\theta + \sin^2\theta = 1$.

## Solution

**Step 1.** There are 17 terms: $5°, 10°, \dots, 85°$. Pairing $\theta$ with $90° - \theta$ gives 8 pairs, each adding to 1.

**Step 2.** The middle term is $\cos^2 45° = \frac{1}{2}$.

**Step 3.** Total: $8 + \frac{1}{2} = \frac{17}{2}$.

**Answer: (C) $\frac{17}{2}$**
