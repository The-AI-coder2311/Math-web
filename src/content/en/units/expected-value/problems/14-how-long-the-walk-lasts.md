---
order: 14
difficulty: easy
lesson: 02-states-and-recursion
choices: ["8","10","12","16","36"]
answer: A
mistakes:
  B: "Use $k(n - k)$ with $k = 2$ and $n = 6$."
  C: "You may have multiplied 2 by 6. The second number is the distance to the far end, 4."
  D: "That is 4 squared. Multiply the two distances to the ends."
  E: "That is the length of the path squared."
verify: "Math.round(((e) => { for (let t = 0; t < 20000; t++) e = e.map((x, i) => (i === 0 || i === 6 ? 0 : 1 + (e[i - 1] + e[i + 1]) / 2)); return e[2]; })(Array(7).fill(0)))"
---

A token sits on spot 2 of a path with spots 0 through 6. Each turn, a fair coin moves it one spot left or right. It stops at 0 or 6. What is the expected number of moves?

## Hint

Use the shortcut for a fair walk between two walls.

## Hint 2

From spot $k$ on a path from 0 to $n$, the walk lasts $k(n - k)$ moves on average.

## Solution

**Step 1.** Here $k = 2$ and $n - k = 4$.

**Step 2.** The expected number of moves is $2 \times 4 = 8$.

**Answer: (A) 8**

## Another way

Let $e_i$ be the expected moves from spot $i$, with $e_0 = e_6 = 0$ and $e_i = 1 + \frac{e_{i-1} + e_{i+1}}{2}$. Solving gives $e_1 = 5$, $e_2 = 8$, $e_3 = 9$.
