---
order: 8
difficulty: hard
lesson: 01-unit-circle
choices: ["30","60","150","180","210"]
answer: D
mistakes:
  A: "That is one possible angle. An obtuse angle has the same sine."
  B: "Check the sine: (1/2) × 10 × 16 × sin A = 40 gives sin A = 1/2."
  C: "That is one possible angle. Its partner, 30°, also works."
  E: "An angle of a triangle must be less than 180°, so 210° can’t be one of them."
verify: "sum(range(1, 179).filter((A) => Math.abs(0.5 * 10 * 16 * Math.sin(A * Math.PI / 180) - 40) < 1e-9))"
---

In triangle $ABC$, $AB = 10$, $AC = 16$, and the area is 40. What is the sum of all possible measures of angle $A$, in degrees?

## Hint

Use area $= \frac{1}{2} \times AB \times AC \times \sin A$.

## Hint 2

You'll get $\sin A = \frac{1}{2}$. Two angles between $0°$ and $180°$ have that sine.

## Solution

**Step 1.** $\frac{1}{2} \times 10 \times 16 \times \sin A = 40$, so $\sin A = \frac{1}{2}$.

**Step 2.** Angle $A$ can be $30°$ or $150°$, and both give a real triangle.

**Step 3.** The sum is $180$.

**Answer: (D) 180**
