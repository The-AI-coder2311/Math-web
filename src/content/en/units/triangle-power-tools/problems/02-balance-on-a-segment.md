---
order: 2
difficulty: easy
lesson: 01-mass-points
choices: ["5", "6", "8", "10", "12"]
answer: D
mistakes:
  A: "That's 5 parts, but each part is longer than 1."
  B: "That's $DB$. The heavier end is closer to the balance point."
  C: "That's the midpoint, where the masses would be equal."
  E: "Check: $3 \\times 12 = 36$ and $5 \\times 4 = 20$ don't match."
verify: "range(0, 16).find((d) => 3 * d === 5 * (16 - d))"
---

Segment $AB$ has length 16. A mass of 3 is placed at $A$ and a mass of 5 is placed at $B$. The balance point is $D$. What is $AD$?

## Hint

$3 \times AD = 5 \times DB$.

## Hint 2

So $AD$ to $DB$ is 5 to 3, which makes 8 parts.

## Solution

$3 \times AD = 5 \times DB$, so $AD : DB = 5 : 3$. The 8 parts make 16, so each part is 2, and $AD = 5 \times 2 = 10$. Check: $3 \times 10 = 30$ and $5 \times 6 = 30$.

**Answer: (D) 10**
