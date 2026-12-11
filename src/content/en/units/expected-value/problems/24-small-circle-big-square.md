---
order: 24
difficulty: easy
lesson: 03-geometric-probability
choices: ["$\\frac{\\pi}{16}$","$\\frac{1}{4}$","$\\frac{\\pi}{8}$","$\\frac{\\pi}{4}$","$\\frac{\\pi}{2}$"]
answer: A
mistakes:
  B: "That compares the circle’s width to the square’s area. Compare the two areas."
  C: "Check the square's area. It is $4 \\times 4 = 16$."
  D: "That would be a circle touching all four sides. This circle has radius 1, not 2."
  E: "Check both areas: the circle is π and the square is 16."
verify: "'\\\\pi/' + 1 / (Math.PI * 1 ** 2 / (4 * 4) / Math.PI)"
---

A dart lands at a random point inside a square with side length 4. A circle of radius 1 is drawn at the center of the square. What is the probability that the dart lands inside the circle?

## Hint

Divide the circle’s area by the square’s area.

## Hint 2

The circle's area is $\pi \times 1^2 = \pi$.

## Solution

**Step 1.** Circle: $\pi \times 1^2 = \pi$. Square: $4 \times 4 = 16$.

**Step 2.** The chance is $\frac{\pi}{16}$.

**Answer: (A) $\frac{\pi}{16}$**
