---
order: 30
difficulty: medium
lesson: 03-law-of-sines-cosines
choices: ["$\\frac{1}{8}$","$\\frac{1}{4}$","$\\frac{3}{8}$","$\\frac{9}{16}$","$\\frac{3}{4}$"]
answer: A
mistakes:
  B: "Check the top: 16 + 25 − 36 = 5."
  C: "Check the bottom: 2 × 4 × 5 = 40."
  D: "That is the cosine of the angle across from 5."
  E: "That is the cosine of the smallest angle, across from 4."
verify: "toFraction(Math.cos(((f) => { let lo = 0, hi = Math.PI; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) < 6) lo = m; else hi = m; } return lo; })((t) => Math.hypot(4 - 5 * Math.cos(t), 5 * Math.sin(t)))))"
---

A triangle has sides 4, 5 and 6. What is the cosine of its largest angle?

## Hint

The largest angle is across from 6.

## Hint 2

$\cos C = \frac{4^2 + 5^2 - 6^2}{2 \times 4 \times 5}$.

## Solution

**Step 1.** $\cos C = \frac{16 + 25 - 36}{40} = \frac{5}{40} = \frac{1}{8}$.

The cosine is positive, so even the largest angle is acute.

**Answer: (A) $\frac{1}{8}$**
