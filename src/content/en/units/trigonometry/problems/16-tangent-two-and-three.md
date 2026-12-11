---
order: 16
difficulty: medium
lesson: 02-identities
choices: ["45","90","120","135","150"]
answer: D
mistakes:
  A: "Check the sign. The tangent of the sum is −1, not 1."
  B: "The tangent of 90° doesn’t exist, but here the formula gives −1."
  C: "$\\tan 120° = -\\sqrt{3}$, not −1."
  E: "$\\tan 150° = -\\frac{\\sqrt{3}}{3}$, not −1."
verify: "Math.round((Math.atan(2) + Math.atan(3)) * 180 / Math.PI)"
---

Angles $A$ and $B$ are acute, with $\tan A = 2$ and $\tan B = 3$. What is $A + B$, in degrees?

## Hint

$\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A\tan B}$.

## Hint 2

The formula gives $\frac{5}{1 - 6} = -1$. Which angle between $0°$ and $180°$ has tangent $-1$?

## Solution

**Step 1.** $\tan(A + B) = \frac{2 + 3}{1 - 6} = -1$.

**Step 2.** $A + B$ is between $0°$ and $180°$, and the angle there with tangent $-1$ is $135°$.

**Answer: (D) 135**
