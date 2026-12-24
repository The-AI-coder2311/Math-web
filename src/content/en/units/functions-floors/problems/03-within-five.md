---
order: 3
difficulty: easy
lesson: 01-absolute-value
choices: ["5", "6", "9", "10", "11"]
answer: E
mistakes:
  A: "That counts only one side of 2."
  B: "That counts 2 and one side. Count the other side too."
  C: "That leaves out the two endpoints, but a distance of exactly 5 is allowed."
  D: "Don't forget 2 itself, which is at distance 0."
verify: "range(-100, 100).filter((x) => Math.abs(x - 2) <= 5).length"
---

How many integers $x$ satisfy $|x - 2| \le 5$?

## Hint

Which points on the number line are at most 5 away from 2?

## Hint 2

The integers run from $-3$ to 7.

## Solution

$x$ is at most 5 away from 2, so $-3 \le x \le 7$. That's 5 integers below 2, 5 above it, and 2 itself: $5 + 5 + 1 = 11$.

**Answer: (E) 11**
