---
order: 23
difficulty: easy
lesson: 03-law-of-sines-cosines
choices: ["30","45","60","90","120"]
answer: C
mistakes:
  A: "That would need a cosine of $\\frac{\\sqrt{3}}{2}$. Compute the cosine with the Law of Cosines."
  B: "Compute the cosine: (25 + 64 − 49) ÷ 80 = 1/2."
  D: "$5^2 + 8^2 = 89$, not $7^2 = 49$, so the angle isn't right."
  E: "The cosine comes out positive, so the angle is acute."
verify: "Math.round(Math.acos((25 + 64 - 49) / 80) * 180 / Math.PI)"
---

A triangle has sides 5, 7 and 8. What is the measure, in degrees, of the angle across from the side of length 7?

## Hint

Solve the Law of Cosines for the cosine: $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$.

## Hint 2

Here $c = 7$, and $a$ and $b$ are 5 and 8.

## Solution

**Step 1.** $\cos C = \frac{25 + 64 - 49}{2 \times 5 \times 8} = \frac{40}{80} = \frac{1}{2}$.

**Step 2.** So the angle is $60°$.

**Answer: (C) 60**
