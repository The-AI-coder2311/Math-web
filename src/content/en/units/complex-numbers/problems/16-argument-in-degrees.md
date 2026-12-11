---
order: 16
difficulty: medium
lesson: 02-complex-plane
choices: ["60","120","210","240","300"]
answer: D
mistakes:
  A: "That is the reference angle. The point is in the third quadrant."
  B: "That is in the second quadrant, where the real part is negative but the imaginary part is positive."
  C: "Check the reference angle: tan = √3 means 60°, not 30°."
  E: "That is in the fourth quadrant, where the real part is positive."
verify: "Math.round((Math.atan2(-Math.sqrt(3), -1) * 180 / Math.PI + 360) % 360)"
---

What is the argument of $-1 - \sqrt{3}i$, measured counterclockwise from the positive real axis, in degrees between $0$ and $360$?

## Hint

Plot the point. Which quadrant is it in?

## Hint 2

The reference angle has $\tan = \sqrt{3}$, so it is $60°$.

## Solution

**Step 1.** The point $(-1, -\sqrt{3})$ is in the third quadrant, with a reference angle of $60°$.

**Step 2.** The argument is $180° + 60° = 240°$.

**Answer: (D) 240**
