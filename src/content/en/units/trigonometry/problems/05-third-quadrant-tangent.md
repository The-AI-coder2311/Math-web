---
order: 5
difficulty: medium
lesson: 01-unit-circle
choices: ["$-\\frac{12}{5}$","$-\\frac{5}{12}$","$\\frac{5}{12}$","$\\frac{12}{5}$","$\\frac{13}{5}$"]
answer: D
mistakes:
  A: "In the third quadrant, sine and cosine are both negative, so their quotient is positive."
  B: "That is $\\frac{\\cos\\theta}{\\sin\\theta}$ with a sign slip. Tangent is sine over cosine."
  C: "That is $\\frac{\\cos\\theta}{\\sin\\theta}$. Tangent is sine over cosine."
  E: "That uses the hypotenuse. Tangent is sine over cosine, which is 12/5."
verify: "((t) => { const hits = [[\"-12/5\", -12 / 5], [\"-5/12\", -5 / 12], [\"5/12\", 5 / 12], [\"12/5\", 12 / 5], [\"13/5\", 13 / 5]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(Math.tan(Math.PI + Math.acos(5 / 13)))"
---

An angle $\theta$ is in the third quadrant, and $\cos\theta = -\frac{5}{13}$. What is $\tan\theta$?

## Hint

Use $\sin^2\theta + \cos^2\theta = 1$ to find $\sin\theta$, and choose its sign from the quadrant.

## Hint 2

$\sin^2\theta = 1 - \frac{25}{169} = \frac{144}{169}$, and sine is negative in the third quadrant.

## Solution

**Step 1.** $\sin^2\theta = 1 - \frac{25}{169} = \frac{144}{169}$, so $\sin\theta = -\frac{12}{13}$ in the third quadrant.

**Step 2.** $\tan\theta = \frac{-12/13}{-5/13} = \frac{12}{5}$.

**Answer: (D) $\frac{12}{5}$**
