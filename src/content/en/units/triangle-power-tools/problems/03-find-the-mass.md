---
order: 3
difficulty: easy
lesson: 01-mass-points
choices: ["3", "4", "6", "9", "10"]
answer: B
mistakes:
  A: "That's a number from the ratio, not the mass."
  C: "Equal masses balance only at the midpoint."
  D: "That turns the ratio around. Check: $6 \\times 2$ isn't $9 \\times 3$."
  E: "That's the total mass at $D$."
verify: "range(1, 100).find((c) => 6 * 2 === c * 3)"
---

Point $D$ is on segment $BC$ with $BD : DC = 2 : 3$. A mass of 6 is placed at $B$. What mass at $C$ makes $D$ the balance point?

## Hint

Mass times distance must match: $6 \times BD = m \times DC$.

## Hint 2

Use 2 and 3 for the distances: $6 \times 2 = m \times 3$.

## Solution

$6 \times 2 = m \times 3$, so $m = 12 \div 3 = 4$.

**Answer: (B) 4**
