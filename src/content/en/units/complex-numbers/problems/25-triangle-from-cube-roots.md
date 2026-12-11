---
order: 25
difficulty: medium
lesson: 03-roots-of-unity
choices: ["$\\sqrt{3}$","$2\\sqrt{3}$","$3\\sqrt{3}$","$4\\sqrt{3}$","$6\\sqrt{3}$"]
answer: C
mistakes:
  A: "That is the area of an equilateral triangle with side 2. The side here is 2√3."
  B: "Check the height: the base from −1 − √3i to −1 + √3i is 2√3, and the height to the corner 2 is 3."
  D: "That uses a side of 4. The side is $2\\sqrt{3}$."
  E: "That is the hexagon from z⁶ = 64. Here there are only three corners."
verify: "((t) => { const hits = [[\"\\\\sqrt{3}\", Math.sqrt(3)], [\"2\\\\sqrt{3}\", 2 * Math.sqrt(3)], [\"3\\\\sqrt{3}\", 3 * Math.sqrt(3)], [\"4\\\\sqrt{3}\", 4 * Math.sqrt(3)], [\"6\\\\sqrt{3}\", 6 * Math.sqrt(3)]].filter(([, x]) => Math.abs(x - t) < 1e-9); return hits.length === 1 ? hits[0][0] : 'no single match'; })(((pts) => Math.abs(sum(pts.map((p, i) => p[0] * pts[(i + 1) % 3][1] - pts[(i + 1) % 3][0] * p[1]))) / 2)(roots([1, 0, 0, -8])))"
---

The three solutions of $z^3 = 8$ are the corners of a triangle in the complex plane. What is its area?

## Hint

The solutions are 2 times the cube roots of 1, on a circle of radius 2.

## Hint 2

The corners are $2$ and $-1 \pm \sqrt{3}i$, making an equilateral triangle with side $2\sqrt{3}$.

## Solution

**Step 1.** The corners are $2$, $-1 + \sqrt{3}i$ and $-1 - \sqrt{3}i$. The distance between the last two is $2\sqrt{3}$, so the triangle is equilateral with side $2\sqrt{3}$.

**Step 2.** Area $= \frac{\sqrt{3}}{4} \times (2\sqrt{3})^2 = \frac{\sqrt{3}}{4} \times 12 = 3\sqrt{3}$.

**Answer: (C) $3\sqrt{3}$**
