---
order: 20
difficulty: hard
lesson: 02-complex-plane
choices: ["-1","$-\\frac{23}{27}$","$-\\frac{1}{3}$","$\\frac{1}{27}$","1"]
answer: B
mistakes:
  A: "$\\cos 3\\theta = -1$ would need $\\cos\\theta = \\frac{1}{2}$."
  C: "That is $-\\cos\\theta$. Use $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$."
  D: "That is cos³ θ. The formula is 4cos³ θ − 3cos θ."
  E: "That would need $\\cos\\theta = 1$."
verify: "toFraction(Math.cos(3 * Math.acos(1 / 3)))"
---

If $\cos\theta = \frac{1}{3}$, what is $\cos 3\theta$?

## Hint

Use De Moivre: the real part of $(\cos\theta + i\sin\theta)^3$ is $\cos 3\theta$.

## Hint 2

That gives $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$.

## Solution

**Step 1.** $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$.

**Step 2.** $4 \times \frac{1}{27} - 3 \times \frac{1}{3} = \frac{4}{27} - 1 = -\frac{23}{27}$.

**Answer: (B) $-\frac{23}{27}$**
