---
order: 24
difficulty: medium
lesson: 03-roots-of-unity
choices: ["4","8","$8\\sqrt{2}$","16","32"]
answer: B
mistakes:
  A: "The square’s diagonals have length 4. Area is half the product of the diagonals."
  C: "That multiplies a side by a diagonal. The side is $2\\sqrt{2}$, so the area is $(2\\sqrt{2})^2 = 8$."
  D: "That is the area of a square with side 4. Here the diagonals are 4."
  E: "That is twice the product of the diagonals. Halve it instead."
verify: "Math.round(((pts) => Math.abs(sum(pts.map((p, i) => p[0] * pts[(i + 1) % pts.length][1] - pts[(i + 1) % pts.length][0] * p[1]))) / 2)(roots([1, 0, 0, 0, -16]).sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]))))"
---

The four solutions of $z^4 = 16$ are the corners of a square in the complex plane. What is its area?

## Hint

The solutions are 2, $2i$, $-2$ and $-2i$.

## Hint 2

The diagonals of the square both have length 4.

## Solution

**Step 1.** The corners are $2, 2i, -2, -2i$. The diagonals run from $2$ to $-2$ and from $2i$ to $-2i$, each of length 4.

**Step 2.** The area of a square is half the product of its diagonals: $\frac{4 \times 4}{2} = 8$.

**Answer: (B) 8**
