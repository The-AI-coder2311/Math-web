---
order: 19
difficulty: hard
lesson: 02-ceva-and-menelaus
choices: ["5", "7", "12", "13", "25"]
answer: D
mistakes:
  A: "Two choices don't fix the third one this way. List the ratios on each side."
  B: "That leaves out the ratios 5 and $\\frac{1}{5}$."
  C: "Don't forget the case where all three points are midpoints."
  E: "That assumes that any two choices have a matching third choice. Often they don't."
verify: "product(range(1, 5), range(1, 5), range(1, 5)).filter(([a, b, c]) => a * b * c === (6 - a) * (6 - b) * (6 - c)).length"
---

Each side of equilateral triangle $ABC$ has length 6 and is divided into 6 equal parts by 5 points. One of the 5 points is chosen on each side, and each chosen point is joined to the opposite corner. For how many of the $5 \times 5 \times 5$ ways to choose do the three segments all pass through one point?

## Hint

Going around the triangle, what ratios can each chosen point make?

## Hint 2

The possible ratios are $\frac{1}{5}, \frac{1}{2}, 1, 2$ and 5. Three of them must multiply to 1.

## Solution

Each point splits its side in one of the ratios $\frac{1}{5}, \frac{1}{2}, 1, 2, 5$. By Ceva's Theorem, the segments meet at one point exactly when the three ratios multiply to 1. The possible sets are $1, 1, 1$ (1 order), $1, 2, \frac{1}{2}$ (6 orders) and $1, 5, \frac{1}{5}$ (6 orders). No other set works, because the 2s and the 5s have to cancel separately. The total is $1 + 6 + 6 = 13$.

**Answer: (D) 13**
