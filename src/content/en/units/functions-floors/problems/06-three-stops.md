---
order: 6
difficulty: medium
lesson: 01-absolute-value
choices: ["3", "5", "8", "9", "14"]
answer: C
mistakes:
  A: "That's only the distance from 4 to 1. There are three distances to add."
  B: "That's only the distance from 4 to 9. There are three distances to add."
  D: "That's the total at $x = 3$ or $x = 5$. Try the middle point."
  E: "That's the total at $x = 0$. You can do better between the points."
verify: "Math.min(...range(-400, 400).map((k) => Math.abs(k / 4 - 1) + Math.abs(k / 4 - 4) + Math.abs(k / 4 - 9)))"
---

What is the smallest possible value of $|x - 1| + |x - 4| + |x - 9|$, where $x$ is a real number?

## Hint

Handle the outer pair, 1 and 9, first.

## Hint 2

Any $x$ from 1 to 9 is equally good for the outer pair. Which one is best for 4?

## Solution

For any $x$ from 1 to 9, the distances to 1 and 9 add to 8, and that's the least they can be. The distance to 4 is smallest, 0, at $x = 4$, which is inside that range. So the minimum is $8 + 0 = 8$.

**Answer: (C) 8**
