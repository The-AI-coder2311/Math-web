---
order: 27
difficulty: hard
lesson: 03-law-of-sines-cosines
choices: ["2","$\\frac{5}{2}$","3","$\\frac{25}{8}$","4"]
answer: D
mistakes:
  A: "Check the sine: the angle across from 6 has sine 24/25, so 2R = 6 ÷ (24/25)."
  B: "That is half of a side of length 5. The circle’s center isn’t the midpoint of a side here."
  C: "That is half of the base. The center is above the base, so the radius is longer."
  E: "That is the height to the base. The radius is a bit less."
verify: "toFraction(((a, b, c) => (a * b * c) / (4 * Math.sqrt(((a + b + c) / 2) * ((b + c - a) / 2) * ((a + c - b) / 2) * ((a + b - c) / 2))))(5, 5, 6))"
---

A triangle has sides 5, 5 and 6. What is the radius of the circle through its three corners?

## Hint

Find the cosine of the angle between the two sides of length 5, then its sine.

## Hint 2

$\cos C = \frac{25 + 25 - 36}{50} = \frac{7}{25}$, so $\sin C = \frac{24}{25}$. Then $\frac{6}{\sin C} = 2R$.

## Solution

**Step 1.** For the angle $C$ across from 6: $\cos C = \frac{14}{50} = \frac{7}{25}$, so $\sin C = \frac{24}{25}$.

**Step 2.** $2R = \frac{6}{24/25} = \frac{25}{4}$, so $R = \frac{25}{8}$.

**Answer: (D) $\frac{25}{8}$**

## Another way

The area is 12 (base 6, height 4), and $R = \frac{abc}{4 \times \text{area}} = \frac{150}{48} = \frac{25}{8}$.
