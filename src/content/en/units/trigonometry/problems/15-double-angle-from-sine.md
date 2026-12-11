---
order: 15
difficulty: medium
lesson: 02-identities
choices: ["$\\frac{1}{8}$","$\\frac{1}{2}$","$\\frac{3}{4}$","$\\frac{7}{8}$","$\\frac{15}{16}$"]
answer: D
mistakes:
  A: "That is 2 sin² A. The formula is 1 − 2 sin² A."
  B: "That is 2 sin A. Use cos 2A = 1 − 2 sin² A."
  C: "That is 1 − sin A. The formula squares sin A."
  E: "That is $\\cos^2 A$. You want $\\cos 2A$."
verify: "toFraction(Math.cos(2 * Math.asin(1 / 4)))"
---

If $\sin A = \frac{1}{4}$, what is $\cos 2A$?

## Hint

Pick the form of $\cos 2A$ that uses only $\sin A$.

## Hint 2

$\cos 2A = 1 - 2\sin^2 A$.

## Solution

**Step 1.** $\cos 2A = 1 - 2\sin^2 A = 1 - 2 \times \frac{1}{16}$.

**Step 2.** That is $1 - \frac{1}{8} = \frac{7}{8}$.

**Answer: (D) $\frac{7}{8}$**
