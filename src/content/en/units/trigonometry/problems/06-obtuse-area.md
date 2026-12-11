---
order: 6
difficulty: medium
lesson: 01-unit-circle
choices: ["9","18","$18\\sqrt{3}$","36","72"]
answer: B
mistakes:
  A: "You may have halved twice too many times. Area is $\\frac{1}{2} \\times 8 \\times 9 \\times \\sin 150°$."
  C: "That uses $\\sin 150° = \\frac{\\sqrt{3}}{2}$. The reference angle is $30°$, so it is $\\frac{1}{2}$."
  D: "You may have used sin 150° = 1. It is 1/2."
  E: "That is 8 × 9. The formula has two factors of 1/2 here: one from the formula and one from the sine."
verify: "Math.round(0.5 * 8 * 9 * Math.sin(150 * Math.PI / 180))"
---

A triangle has sides of length 8 and 9 with a $150°$ angle between them. What is its area?

## Hint

Area $= \frac{1}{2}ab\sin C$.

## Hint 2

$\sin 150° = \sin 30° = \frac{1}{2}$.

## Solution

**Step 1.** $\sin 150° = \frac{1}{2}$.

**Step 2.** Area $= \frac{1}{2} \times 8 \times 9 \times \frac{1}{2} = 18$.

**Answer: (B) 18**
