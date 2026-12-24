---
order: 10
difficulty: hard
lesson: 01-absolute-value
choices: ["50", "60", "61", "85", "121"]
answer: C
mistakes:
  A: "That's the area of the diamond, not the number of points."
  B: "Don't forget the point $(0, 0)$."
  D: "That's the count for a total of at most 6."
  E: "That counts the whole $11 \\times 11$ square of points around the diamond."
verify: "product(range(-9, 9), range(-9, 9)).filter(([x, y]) => Math.abs(x) + Math.abs(y) <= 5).length"
---

How many points $(x, y)$ with integer coordinates satisfy $|x| + |y| \le 5$?

## Hint

Fix $x$, and count the choices for $y$.

## Hint 2

If $x = 0$, there are 11 choices for $y$. If $x = 1$ or $x = -1$, there are 9.

## Solution

When $|x| = k$, $y$ can be anything from $-(5 - k)$ to $5 - k$, which is $11 - 2k$ choices. So the count is $11 + 2(9 + 7 + 5 + 3 + 1) = 11 + 2 \times 25 = 61$.

**Answer: (C) 61**
