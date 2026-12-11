---
order: 24
difficulty: medium
lesson: 03-law-of-sines-cosines
choices: ["60","90","100","120","150"]
answer: D
mistakes:
  A: "That is the cosine’s size, but the sign is negative, so the angle is obtuse."
  B: "$3^2 + 5^2 = 34$, which isn't $7^2 = 49$, so the angle isn't right."
  C: "Compute the cosine exactly: (9 + 25 − 49) ÷ 30 = −1/2."
  E: "$\\cos 150° = -\\frac{\\sqrt{3}}{2}$. Here the cosine is $-\\frac{1}{2}$."
verify: "Math.round(Math.acos((9 + 25 - 49) / 30) * 180 / Math.PI)"
---

What is the measure, in degrees, of the largest angle of a triangle with sides 3, 5 and 7?

## Hint

The largest angle is across from the longest side.

## Hint 2

$\cos C = \frac{9 + 25 - 49}{2 \times 3 \times 5}$.

## Solution

**Step 1.** $\cos C = \frac{9 + 25 - 49}{30} = -\frac{15}{30} = -\frac{1}{2}$.

**Step 2.** So the largest angle is $120°$.

**Answer: (D) 120**
