---
order: 21
difficulty: easy
lesson: 03-stewart-and-medians
choices: ["4.8", "5", "6", "7", "10"]
answer: B
mistakes:
  A: "That's the height to the hypotenuse, not the median."
  C: "That's one of the legs."
  D: "That's the average of the legs."
  E: "That's the whole hypotenuse."
verify: "Math.hypot(6 / 2, 8 / 2)"
---

A right triangle has legs of length 6 and 8. How long is the median from the right angle to the hypotenuse?

## Hint

Find the hypotenuse first.

## Hint 2

The midpoint of the hypotenuse is the same distance from all three corners.

## Solution

The hypotenuse is $\sqrt{36 + 64} = 10$. Its midpoint is the same distance from all three corners, so the median is half the hypotenuse: $10 \div 2 = 5$.

**Answer: (B) 5**
