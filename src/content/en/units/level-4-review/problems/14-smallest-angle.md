---
order: 14
difficulty: medium
from: trigonometry/03-law-of-sines-cosines
choices: ["$-\\frac{11}{16}$","$\\frac{1}{4}$","$\\frac{17}{32}$","$\\frac{11}{16}$","$\\frac{3}{4}$"]
answer: D
mistakes:
  A: "Check the sign. The side across from the angle is the one you subtract."
  B: "That's the cosine of the largest angle, the one across from 8."
  C: "That's the cosine of the middle angle, the one across from 7."
  E: "That's $\\frac{6}{8}$, one side over another. This isn't a right triangle, so use the Law of Cosines."
verify: "toFraction((7 * 7 + 8 * 8 - 6 * 6) / (2 * 7 * 8))"
---

A triangle has sides 6, 7 and 8. What is the cosine of its smallest angle?

## Hint

The smallest angle is across from the shortest side.

## Hint 2

Use the Law of Cosines with 6 as the side across from the angle: $6^2 = 7^2 + 8^2 - 2 \cdot 7 \cdot 8 \cos A$.

## Solution

**Step 1.** The smallest angle $A$ is across from the side of length 6.

**Step 2.** By the Law of Cosines, $\cos A = \frac{7^2 + 8^2 - 6^2}{2 \cdot 7 \cdot 8} = \frac{77}{112} = \frac{11}{16}$.

**Answer: (D) $\frac{11}{16}$**
