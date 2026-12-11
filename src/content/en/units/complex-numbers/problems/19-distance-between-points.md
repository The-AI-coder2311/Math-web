---
order: 19
difficulty: easy
lesson: 02-complex-plane
choices: ["3","4","5","7","25"]
answer: C
mistakes:
  A: "That is the vertical distance alone."
  B: "That is the horizontal distance alone."
  D: "That adds the horizontal and vertical distances. Use the Pythagorean Theorem."
  E: "That is the distance squared."
verify: "Math.hypot(3 - -1, 2 - -1)"
---

In the complex plane, how far apart are the points $3 + 2i$ and $-1 - i$?

## Hint

The distance is the modulus of the difference.

## Hint 2

$(3 + 2i) - (-1 - i) = 4 + 3i$.

## Solution

**Step 1.** The difference is $4 + 3i$.

**Step 2.** Its modulus is $\sqrt{16 + 9} = 5$.

**Answer: (C) 5**
