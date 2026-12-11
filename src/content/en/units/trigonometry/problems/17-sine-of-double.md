---
order: 17
difficulty: medium
lesson: 02-identities
choices: ["$\\frac{7}{25}$","$\\frac{12}{25}$","$\\frac{24}{25}$","$\\frac{6}{5}$"]
answer: C
mistakes:
  A: "That is $\\cos 2\\theta$. The question asks for $\\sin 2\\theta$."
  B: "That is sin θ cos θ. The double-angle formula has a 2 in front."
  D: "That is 2 sin θ. Multiply by cos θ too."
verify: "toFraction(Math.sin(2 * Math.asin(3 / 5)))"
---

An angle $\theta$ is acute and $\sin\theta = \frac{3}{5}$. What is $\sin 2\theta$?

## Hint

First find $\cos\theta$.

## Hint 2

$\cos\theta = \frac{4}{5}$, and $\sin 2\theta = 2\sin\theta\cos\theta$.

## Solution

**Step 1.** $\cos\theta = \frac{4}{5}$, from the 3-4-5 triangle.

**Step 2.** $\sin 2\theta = 2 \times \frac{3}{5} \times \frac{4}{5} = \frac{24}{25}$.

**Answer: (C) $\frac{24}{25}$**
