---
order: 30
difficulty: hard
lesson: 03-stewart-and-medians
choices: ["36", "72", "80", "96", "144"]
answer: C
mistakes:
  A: "That's the square of the median. The question has two other segments."
  B: "That's twice the square of the median, but $D$ and $E$ aren't at the midpoint."
  D: "That's $\\frac{2}{3}$ of 144. Check a right triangle with equal legs."
  E: "That's $BC^2$, which is larger."
verify: "((b, c) => Math.round(((2 * b / 3) ** 2 + (c / 3) ** 2 + (b / 3) ** 2 + (2 * c / 3) ** 2) * 1e6) / 1e6)(12 * 0.6, 12 * 0.8)"
---

Triangle $ABC$ has a right angle at $A$, and $BC = 12$. Points $D$ and $E$ divide $BC$ into three equal parts. What is $AD^2 + AE^2$?

## Hint

Put $A$ at the origin, or use Stewart's Theorem twice.

## Hint 2

With $B = (b, 0)$ and $C = (0, c)$, the points are $\left(\frac{2b}{3}, \frac{c}{3}\right)$ and $\left(\frac{b}{3}, \frac{2c}{3}\right)$.

## Solution

Put $A = (0, 0)$, $B = (b, 0)$ and $C = (0, c)$, so $b^2 + c^2 = 144$. Then $D = \left(\frac{2b}{3}, \frac{c}{3}\right)$ and $E = \left(\frac{b}{3}, \frac{2c}{3}\right)$. Adding the squared distances from $A$ gives $\frac{4b^2 + c^2 + b^2 + 4c^2}{9} = \frac{5(b^2 + c^2)}{9}$. That's $\frac{5 \times 144}{9} = 80$.

**Answer: (C) 80**
