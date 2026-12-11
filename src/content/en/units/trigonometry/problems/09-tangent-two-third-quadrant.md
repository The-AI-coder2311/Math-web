---
order: 9
difficulty: hard
lesson: 01-unit-circle
choices: ["$-\\frac{3\\sqrt{5}}{5}$","$-\\frac{\\sqrt{5}}{5}$","$\\frac{\\sqrt{5}}{5}$","$\\frac{3\\sqrt{5}}{5}$","$3$"]
answer: A
mistakes:
  B: "That is sin θ − cos θ. The question asks for the sum."
  C: "Check the signs. Both sine and cosine are negative in the third quadrant."
  D: "That is the answer for the first quadrant. In the third, both values are negative."
  E: "That is tan θ + 1. Find sine and cosine separately first."
verify: "((t) => { const hits = [[\"-\\\\frac{3\\\\sqrt{5}}{5}\", -3 * Math.sqrt(5) / 5], [\"-\\\\frac{\\\\sqrt{5}}{5}\", -Math.sqrt(5) / 5], [\"\\\\frac{\\\\sqrt{5}}{5}\", Math.sqrt(5) / 5], [\"\\\\frac{3\\\\sqrt{5}}{5}\", 3 * Math.sqrt(5) / 5], [\"3\", 3]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(((t) => Math.sin(t) + Math.cos(t))(Math.PI + Math.atan(2)))"
---

An angle $\theta$ is in the third quadrant, and $\tan\theta = 2$. What is $\sin\theta + \cos\theta$?

## Hint

Draw a right triangle with legs 1 and 2 for the reference angle. Its hypotenuse is $\sqrt{5}$.

## Hint 2

In the third quadrant, $\sin\theta = -\frac{2}{\sqrt{5}}$ and $\cos\theta = -\frac{1}{\sqrt{5}}$.

## Solution

**Step 1.** The reference triangle has legs 1 and 2, so its hypotenuse is $\sqrt{5}$.

**Step 2.** In the third quadrant, $\sin\theta = -\frac{2}{\sqrt{5}}$ and $\cos\theta = -\frac{1}{\sqrt{5}}$.

**Step 3.** The sum is $-\frac{3}{\sqrt{5}} = -\frac{3\sqrt{5}}{5}$.

**Answer: (A) $-\frac{3\sqrt{5}}{5}$**
