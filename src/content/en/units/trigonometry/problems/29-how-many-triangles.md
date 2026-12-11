---
order: 29
difficulty: medium
lesson: 03-law-of-sines-cosines
choices: ["0","1","2","3","infinitely many"]
answer: C
mistakes:
  A: "Side a is longer than the height b sin A = 4, so it can reach the other side."
  B: "Side a is shorter than b, so it can swing to two different spots."
  D: "Two angles have $\\sin B = \\frac{2}{3}$, so there are at most two triangles."
  E: "Two sides and an angle fix the triangle up to the two choices for angle B."
verify: "[Math.asin(8 * Math.sin(Math.PI / 6) / 6), Math.PI - Math.asin(8 * Math.sin(Math.PI / 6) / 6)].filter((B) => B + Math.PI / 6 < Math.PI - 1e-9).length"
---

How many different triangles have $a = 6$, $b = 8$ and angle $A = 30°$, where $a$ is the side across from angle $A$ and $b$ is the side across from angle $B$?

## Hint

Use the Law of Sines to find $\sin B$.

## Hint 2

$\sin B = \frac{8 \sin 30°}{6} = \frac{2}{3}$. How many angles have that sine, and do both fit in a triangle with $A = 30°$?

## Solution

**Step 1.** $\sin B = \frac{8 \times \frac{1}{2}}{6} = \frac{2}{3}$. So $B \approx 41.8°$ or $B \approx 138.2°$.

**Step 2.** Both work, since $30° + 138.2° < 180°$. So there are 2 triangles.

**Answer: (C) 2**
