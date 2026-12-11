---
order: 10
difficulty: medium
lesson: 01-unit-circle
choices: ["0.2","0.4","0.6","0.75","0.8"]
answer: E
mistakes:
  A: "Sines and cosines don’t subtract like that. Use sin² θ + cos² θ = 1."
  B: "That is 1 − 0.6. The identity uses squares: sin² θ = 1 − 0.36."
  C: "That is $\\cos\\theta$. The question asks for $\\sin\\theta$."
  D: "That is 0.6 ÷ 0.8, a tangent. Find sin θ from the identity."
verify: "Math.round(Math.sin(Math.acos(0.6)) * 10) / 10"
---

An angle $\theta$ is acute and $\sin(90° - \theta) = 0.6$. What is $\sin\theta$?

## Hint

$\sin(90° - \theta) = \cos\theta$.

## Hint 2

So $\cos\theta = 0.6$. Use $\sin^2\theta + \cos^2\theta = 1$.

## Solution

**Step 1.** $\sin(90° - \theta) = \cos\theta$, so $\cos\theta = 0.6$.

**Step 2.** $\sin^2\theta = 1 - 0.36 = 0.64$, and $\theta$ is acute, so $\sin\theta = 0.8$.

**Answer: (E) 0.8**
