---
order: 5
difficulty: medium
lesson: 01-absolute-value
choices: ["0", "4", "8", "11", "14"]
answer: C
mistakes:
  A: "The total is 0 only if $x$ is at 3 and at 11 at the same time."
  B: "That's the distance from the middle to one of the points. Add both distances."
  D: "That's one of the points, not a total distance."
  E: "That's the total at $x = 0$. Moving toward the points makes it smaller."
verify: "Math.min(...range(-400, 400).map((k) => Math.abs(k / 4 - 3) + Math.abs(k / 4 - 11)))"
---

What is the smallest possible value of $|x - 3| + |x - 11|$, where $x$ is a real number?

## Hint

Read it as the distance to 3 plus the distance to 11.

## Hint 2

What happens to the total when $x$ is anywhere between 3 and 11?

## Solution

The sum is the distance from $x$ to 3 plus the distance from $x$ to 11. If $x$ is between them, the two distances exactly cover the gap, so the total is $11 - 3 = 8$. Outside the gap, the total is larger.

**Answer: (C) 8**
