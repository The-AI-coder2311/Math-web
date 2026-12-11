---
order: 5
difficulty: easy
from: trigonometry/01-unit-circle
choices: ["-2","-1","0","1","2"]
answer: C
mistakes:
  A: "Check $\\tan 225^\\circ$. In the third quadrant, sine and cosine are both negative, so their ratio is positive."
  B: "That's only $\\cos 180^\\circ$. Add $\\tan 225^\\circ$, which is 1."
  D: "That's only $\\tan 225^\\circ$. Add $\\cos 180^\\circ$, which is $-1$."
  E: "Check $\\cos 180^\\circ$. The point at $180^\\circ$ is $(-1, 0)$."
verify: "Math.round(Math.tan((225 * Math.PI) / 180) + Math.cos(Math.PI))"
---

What is $\tan 225^\circ + \cos 180^\circ$?

## Hint

Find each point on the unit circle. Which quadrant is $225^\circ$ in?

## Hint 2

$225^\circ$ is $45^\circ$ past $180^\circ$, so its point is $\left(-\frac{\sqrt{2}}{2}, -\frac{\sqrt{2}}{2}\right)$.

## Solution

**Step 1.** At $225^\circ$, sine and cosine are both $-\frac{\sqrt{2}}{2}$, so the tangent is 1.

**Step 2.** At $180^\circ$ the point is $(-1, 0)$, so $\cos 180^\circ$ is $-1$.

**Step 3.** The sum is $1 + (-1) = 0$.

**Answer: (C) 0**
