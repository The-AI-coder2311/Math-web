---
order: 11
difficulty: medium
from: trigonometry/02-identities
choices: ["-2","$\\frac{1}{2}$","1","$\\frac{3}{2}$","2"]
answer: E
mistakes:
  A: "Check the bottom: $3 - 1 = 2$, which is positive."
  B: "That's the fraction upside down: $\\frac{3 - 1}{3 + 1}$."
  C: "You can't cancel $\\sin\\theta$ or $\\cos\\theta$ across a sum. Divide every term by $\\cos\\theta$ instead."
  D: "That puts only $\\tan\\theta$ on top. Dividing $\\sin\\theta + \\cos\\theta$ by $\\cos\\theta$ gives $\\tan\\theta + 1$."
verify: "((t) => Math.round((Math.sin(t) + Math.cos(t)) / (Math.sin(t) - Math.cos(t))))(Math.atan(3))"
---

If $\tan\theta = 3$, what is $\dfrac{\sin\theta + \cos\theta}{\sin\theta - \cos\theta}$?

## Hint

You don't need $\sin\theta$ or $\cos\theta$ on their own. Turn the fraction into one about $\tan\theta$.

## Hint 2

Divide the top and the bottom by $\cos\theta$.

## Solution

Dividing the top and the bottom by $\cos\theta$ gives $\dfrac{\tan\theta + 1}{\tan\theta - 1} = \dfrac{3 + 1}{3 - 1} = 2$.

**Answer: (E) 2**
