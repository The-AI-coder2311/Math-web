---
order: 21
difficulty: medium
from: functions-floors/01-absolute-value
choices: ["4", "9", "13", "17", "26"]
answer: C
mistakes:
  A: "That's only the inner pair, 5 and 9. Add the outer pair too."
  B: "That's only the outer pair, 2 and 11. Add the inner pair too."
  D: "That's the total at $x = 11$. Try a point between 5 and 9."
  E: "That's twice the smallest total."
verify: "Math.min(...range(-80, 80).map((k) => sum([2, 5, 9, 11].map((p) => Math.abs(k / 4 - p)))))"
---

What is the smallest possible value of $|x - 2| + |x - 5| + |x - 9| + |x - 11|$, where $x$ is a real number?

## Hint

Read each part as a distance.

## Hint 2

Pair the outer points, 2 and 11, and the inner points, 5 and 9.

## Solution

Any $x$ from 2 to 11 makes the outer pair add to 9, the least possible. Any $x$ from 5 to 9 makes the inner pair add to 4. Those ranges overlap, so the minimum is $9 + 4 = 13$.

**Answer: (C) 13**
