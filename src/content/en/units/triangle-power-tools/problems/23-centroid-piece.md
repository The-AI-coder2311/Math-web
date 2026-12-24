---
order: 23
difficulty: easy
lesson: 03-stewart-and-medians
choices: ["5", "7.5", "9", "10", "12"]
answer: D
mistakes:
  A: "That's $GM$, the shorter piece."
  B: "The centroid isn't the midpoint of the median."
  C: "The centroid is $\\frac{2}{3}$ of the way from $A$, not $\\frac{3}{5}$."
  E: "The centroid is $\\frac{2}{3}$ of the way from $A$, not $\\frac{4}{5}$."
verify: "((A, B, C) => ((at, T, area) => Math.round(15 * T(A, at(B, C, 1 / 2), B, at(A, C, 1 / 2)) * 1e6) / 1e6)((p, q, t) => [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])], (p, q, r, s) => ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / ((q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0])), (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2))([1, 6], [0, 0], [7, 0])"
---

In triangle $ABC$, $AM$ is a median of length 15, and $G$ is the point where the three medians meet. What is $AG$?

## Hint

The medians cut each other in the ratio 2 to 1.

## Hint 2

The longer piece is next to the corner.

## Solution

The three medians meet at a point that is $\frac{2}{3}$ of the way from each corner to the opposite midpoint. So $AG = \frac{2}{3} \times 15 = 10$.

**Answer: (D) 10**
