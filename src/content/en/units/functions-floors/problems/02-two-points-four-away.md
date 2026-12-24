---
order: 2
difficulty: easy
lesson: 01-absolute-value
choices: ["4", "7", "11", "14", "22"]
answer: D
mistakes:
  A: "That's the distance. You want the sum of the two solutions."
  B: "That's the center, which is the average of the solutions."
  C: "That's only the larger solution. Find the other one too."
  E: "That's twice 11. The other solution is smaller than 7."
verify: "sum(range(-100, 100).filter((x) => Math.abs(x - 7) === 4))"
---

What is the sum of all solutions to $|x - 7| = 4$?

## Hint

$|x - 7|$ is the distance from $x$ to 7.

## Hint 2

Step 4 to the right of 7, and 4 to the left.

## Solution

The solutions are $7 + 4 = 11$ and $7 - 4 = 3$. Their sum is $11 + 3 = 14$.

**Answer: (D) 14**
