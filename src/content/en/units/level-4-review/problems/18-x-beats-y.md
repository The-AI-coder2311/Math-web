---
order: 18
difficulty: medium
from: expected-value/03-geometric-probability
choices: ["$\\frac{1}{3}$","$\\frac{1}{2}$","$\\frac{3}{5}$","$\\frac{2}{3}$","$\\frac{3}{4}$"]
answer: D
mistakes:
  A: "That's the chance that $y$ is bigger."
  B: "That would be right if both numbers came from the same interval. Here $x$ has more room."
  C: "That's $\\frac{3}{3 + 2}$, which compares lengths. Draw the rectangle and compare areas."
  E: "The rectangle has area $3 \\times 2 = 6$, not 8. The region where $y > x$ is a triangle with area 2."
verify: "toFraction(sum(range(0, 1999).map((k) => 3 - (k + 0.5) / 1000)) / 1000 / 6)"
---

A number $x$ is chosen at random from 0 to 3, and a number $y$ is chosen at random from 0 to 2. Every value is equally likely. What is the probability that $x > y$?

## Hint

Plot the pair $(x, y)$ as a point in a 3-by-2 rectangle. Which part has $x > y$?

## Hint 2

The part where $y > x$ is a triangle above the line $y = x$. It's easier to find.

## Solution

**Step 1.** The point $(x, y)$ is equally likely to be anywhere in a rectangle with area $3 \times 2 = 6$.

**Step 2.** The points with $y > x$ form a triangle with corners $(0, 0)$, $(0, 2)$ and $(2, 2)$. Its area is $\frac{1}{2} \times 2 \times 2 = 2$.

**Step 3.** So $x > y$ on an area of $6 - 2 = 4$, and the probability is $\frac{4}{6} = \frac{2}{3}$.

**Answer: (D) $\frac{2}{3}$**
