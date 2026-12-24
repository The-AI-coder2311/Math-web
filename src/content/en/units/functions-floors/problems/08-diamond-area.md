---
order: 8
difficulty: medium
lesson: 01-absolute-value
choices: ["18", "36", "72", "144", "288"]
answer: C
mistakes:
  A: "That's the triangle in one quadrant. There are four of them."
  B: "The side of the diamond isn't 6. Its corners are 6 away from the center."
  D: "That's the $12 \\times 12$ box around the diamond, which covers half of it."
  E: "That's twice the box around the diamond."
verify: "((n) => product(range(-n, n), range(-n, n)).filter(([x, y]) => Math.abs(x) + Math.abs(y) < n).length + product(range(-n, n), range(-n, n)).filter(([x, y]) => Math.abs(x) + Math.abs(y) === n).length / 2 - 1)(6)"
---

What is the area of the region enclosed by the graph of $|x| + |y| = 6$?

## Hint

In the first quadrant, the graph is the line $x + y = 6$.

## Hint 2

The four quadrants are mirror images of each other.

## Solution

In the first quadrant, the region is a right triangle with legs 6 and 6, so its area is $\frac{6 \times 6}{2} = 18$. The other three quadrants match it, so the total is $4 \times 18 = 72$.

**Answer: (C) 72**
